/* ============================================================
   Проверка на прикачените снимки / checking the attached images

   Браузърът прекодира всяка снимка през canvas, преди да я качи, така че
   до Worker-а стига само картина, съставена наново от пиксели. Тук това не
   се приема на доверие: видът се чете от първите байтове, краят на файла
   трябва да е на мястото си и нищо не бива да е закачено след него.

   The browser re-encodes every image through a canvas before uploading, so
   only a picture rebuilt from pixels reaches the Worker. None of that is
   taken on trust here: the type is read from the leading bytes, the end of
   the file has to be where it belongs, and nothing may be appended after it.
   ============================================================ */

export const FILE_LIMITS = {
  maxFiles: 5,
  maxBytes: Math.round(1.5 * 1024 * 1024), // на снимка / per image
  maxTotalBytes: 8 * 1024 * 1024,          // общо / in total
  maxPixels: 40_000_000,
};

const TYPES = {
  png: { ext: 'png', mime: 'image/png' },
  jpg: { ext: 'jpg', mime: 'image/jpeg' },
  webp: { ext: 'webp', mime: 'image/webp' },
};

const at = (b, sig, pos = 0) => sig.every((v, i) => b[pos + i] === v);

/** Видът по първите байтове, '' ако не е png, jpeg или webp. */
export function detectType(b) {
  if (b.length < 16) return '';
  if (at(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'png';
  if (at(b, [0xff, 0xd8, 0xff])) return 'jpg';
  if (at(b, [0x52, 0x49, 0x46, 0x46]) && at(b, [0x57, 0x45, 0x42, 0x50], 8)) return 'webp';
  return '';
}

/** Размерите от заглавката, за да не мине „декомпресионна бомба“. */
export function dimensions(kind, b) {
  if (b.length < 24) return { w: 0, h: 0 };
  if (kind === 'png') {
    const v = new DataView(b.buffer, b.byteOffset);
    return { w: v.getUint32(16), h: v.getUint32(20) };
  }
  if (kind === 'webp') {
    // VP8L и VP8X се срещат рядко при прекодиране през canvas; при тях
    // пропускаме проверката и разчитаме на ограничението за размер.
    if (at(b, [0x56, 0x50, 0x38, 0x20], 12)) {
      const v = new DataView(b.buffer, b.byteOffset);
      return { w: v.getUint16(26, true) & 0x3fff, h: v.getUint16(28, true) & 0x3fff };
    }
    return { w: 0, h: 0 };
  }
  // JPEG: вървим по сегментите до SOF
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
    const len = (b[i + 2] << 8) | b[i + 3];
    if (len < 2) return { w: 0, h: 0 };
    if ((m >= 0xc0 && m <= 0xc3) || (m >= 0xc5 && m <= 0xc7) ||
        (m >= 0xc9 && m <= 0xcb) || (m >= 0xcd && m <= 0xcf)) {
      return { h: (b[i + 5] << 8) | b[i + 6], w: (b[i + 7] << 8) | b[i + 8] };
    }
    i += 2 + len;
  }
  return { w: 0, h: 0 };
}

/**
 * Краят на файла трябва да е краят на изображението. Така отпадат файловете
 * с нещо закачено отзад (архив, скрипт, друг формат).
 * The end of the file has to be the end of the image, which rules out files
 * with something appended (an archive, a script, another format).
 */
export function endsCleanly(kind, b) {
  if (kind === 'jpg') {
    return b[b.length - 2] === 0xff && b[b.length - 1] === 0xd9;
  }
  if (kind === 'png') {
    // ...IEND + CRC(4)
    const tail = b.subarray(b.length - 8, b.length - 4);
    return tail[0] === 0x49 && tail[1] === 0x45 && tail[2] === 0x4e && tail[3] === 0x44;
  }
  if (kind === 'webp') {
    const v = new DataView(b.buffer, b.byteOffset);
    const size = v.getUint32(4, true); // размерът след първите 8 байта
    return size + 8 === b.length || size + 9 === b.length; // допуска изравняващия байт
  }
  return false;
}

/**
 * Превръща частите на multipart заявката в прикачени файлове за писмото.
 * Връща { files, rejected }: files са готови за Resend, rejected изброява
 * причините, за да ги види служителят в писмото.
 */
export async function collectImages(form, ref) {
  const files = [];
  const rejected = [];
  let total = 0;

  for (const [field, value] of form.entries()) {
    if (!field.startsWith('file') || typeof value === 'string') continue;
    if (files.length >= FILE_LIMITS.maxFiles) {
      rejected.push({ name: String(value.name || field), why: 'над пет файла' });
      continue;
    }

    const name = String(value.name || 'image').slice(0, 60);
    let bytes;
    let kind;
    let w = 0;
    let h = 0;
    // Повреденият файл се отказва сам; сигналът продължава без него.
    // A malformed file is refused on its own; the report goes on without it.
    try {
      bytes = new Uint8Array(await value.arrayBuffer());
      if (bytes.length === 0 || bytes.length > FILE_LIMITS.maxBytes) {
        rejected.push({ name, why: 'размерът е извън допустимия' });
        continue;
      }
      kind = detectType(bytes);
      if (!kind) {
        rejected.push({ name, why: 'не е PNG, JPEG или WebP' });
        continue;
      }
      if (!endsCleanly(kind, bytes)) {
        rejected.push({ name, why: 'файлът не завършва като изображение' });
        continue;
      }
      ({ w, h } = dimensions(kind, bytes));
    } catch (e) {
      rejected.push({ name, why: 'файлът не може да бъде прочетен' });
      continue;
    }
    if (w * h > FILE_LIMITS.maxPixels) {
      rejected.push({ name, why: 'прекалено голямо изображение' });
      continue;
    }
    total += bytes.length;
    if (total > FILE_LIMITS.maxTotalBytes) {
      rejected.push({ name, why: 'надхвърля общия размер' });
      continue;
    }

    files.push({
      // Името се сглобява тук: нищо от подателя не стига до пощата.
      // The name is composed here: nothing from the sender reaches the mailbox.
      filename: `${ref}-${files.length + 1}.${TYPES[kind].ext}`,
      contentType: TYPES[kind].mime,
      bytes,
      size: bytes.length,
      width: w,
      height: h,
    });
  }
  return { files, rejected };
}

/** Байтовете в base64, както Resend ги очаква. */
export function toBase64(bytes) {
  let s = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    s += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
  }
  return btoa(s);
}
