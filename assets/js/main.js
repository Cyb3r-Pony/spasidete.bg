/* ============================================================
   СпасиДете.БГ — основни скриптове / main scripts
   Ванилен JavaScript, без външни зависимости.
   Vanilla JavaScript, no external dependencies.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'sd-lang';
  var LANGS = ['bg', 'en'];


  /* ---------- 1. Език / Language ------------------------------------ */

  function readStoredLang() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function storeLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function applyLang(lang, persist) {
    if (LANGS.indexOf(lang) === -1) { lang = 'bg'; }
    var root = document.documentElement;
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    if (persist) { storeLang(lang); }

    // Бутоните на превключвателя / switch buttons
    var buttons = document.querySelectorAll('.langswitch button[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-lang') === lang));
    }

    // Заглавие на документа / document title
    var titleEl = document.querySelector('title[data-title-bg]');
    if (titleEl) {
      var t = titleEl.getAttribute('data-title-' + lang);
      if (t) { document.title = t; }
    }

    // Мета описание / meta description
    var desc = document.querySelector('meta[name="description"][data-desc-bg]');
    if (desc) {
      var d = desc.getAttribute('data-desc-' + lang);
      if (d) { desc.setAttribute('content', d); }
    }

    // Частите, които се рисуват от JavaScript (например календарът), трябва
    // да научат за смяната. Parts drawn by JavaScript (the calendar, say)
    // need to hear about the change.
    try {
      document.dispatchEvent(new CustomEvent('sd:lang', { detail: lang }));
    } catch (e) { /* стари браузъри / older browsers */ }
  }

  function initLang() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get('lang');
    var lang = (LANGS.indexOf(fromUrl) > -1) ? fromUrl : (readStoredLang() || 'bg');
    applyLang(lang, true);

    var sw = document.querySelectorAll('.langswitch button[data-lang]');
    for (var i = 0; i < sw.length; i++) {
      sw[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-lang'), true);
      });
    }
  }

  /* ---------- 2. Началото на страницата / always start at the top ---- */

  /* Текущият език на страницата / the page's current language */
  function curLang() {
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'bg';
  }

  function scrollToTop(smooth) {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: smooth ? 'smooth' : 'auto' });
    } catch (e) {
      window.scrollTo(0, 0);           // по-стари браузъри / older browsers
    }
    // Някои браузъри връщат позицията малко след зареждането. Повтаряме
    // веднъж на следващия кадър, за да остане горе.
    // Some browsers restore the position shortly after load. We repeat it once
    // on the next frame so the page stays at the top.
    if (!smooth) {
      try {
        window.requestAnimationFrame(function () { window.scrollTo(0, 0); });
      } catch (e2) { /* няма rAF / no rAF */ }
    }
  }

  /* Името на файла на текущата страница / the current page's file name */
  function currentPage() {
    var last = window.location.pathname.split('/').pop();
    return last || 'index.html';
  }

  /* Води ли връзката към същата страница? / does the link point at this page? */
  function pointsHere(href) {
    var file = href.split('#')[0].split('?')[0].split('/').pop();
    if (!file) { file = 'index.html'; }
    return file === currentPage();
  }

  function initTopOnNavigate() {
    // Браузърът по подразбиране връща страницата там, където сме я оставили.
    // Изключваме това: всяка страница се отваря от началото си. Единственото
    // изключение е адрес с котва (#...) — тогава скачаме до самия раздел.
    // Browsers restore the previous scroll position by default. We turn that
    // off: every page opens at its top. The only exception is an address with
    // an anchor (#...), where we jump to that section instead.
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
    } catch (e) { /* по-стари браузъри / older browsers */ }

    if (!window.location.hash) {
      scrollToTop(false);
      window.addEventListener('load', function () {
        if (!window.location.hash) { scrollToTop(false); }
      });
    }

    // Връщане от кеша на браузъра (назад/напред) — пак от началото.
    // Returning from the browser's cache (back/forward) — from the top again.
    window.addEventListener('pageshow', function (e) {
      if (e.persisted && !window.location.hash) { scrollToTop(false); }
    });

    var links = document.querySelectorAll('.brand, .nav__links a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href') || '';

        // Външни адреси и отваряне в нов раздел не се пипат.
        // External addresses and new-tab clicks are left alone.
        if (!href || /^(https?:|mailto:|tel:)/i.test(href)) { return; }
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) { return; }

        if (pointsHere(href) && href.indexOf('#') === -1) {
          // Вече сме на тази страница — плавно нагоре, без презареждане.
          // Already on this page — glide to the top instead of reloading.
          e.preventDefault();
          scrollToTop(true);
          if (document.activeElement && document.activeElement.blur) {
            document.activeElement.blur();
          }
        }
        // Друга страница се отваря от началото си сама — за това се грижи
        // scrollRestoration = 'manual' плюс превъртането при зареждане по-горе.
        // A different page opens at its top on its own — scrollRestoration =
        // 'manual' plus the scroll on load above take care of that.
      });
    }
  }

  /* ---------- 3. Мобилна навигация / mobile navigation -------------- */

  function initNav() {
    var toggle = document.querySelector('.navtoggle');
    var nav = document.querySelector('.nav__links');
    if (!toggle || !nav) { return; }

    function close() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    // Затваряне при избор на връзка / close after choosing a link
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && nav.classList.contains('is-open')) { close(); }
    });

    // Затваряне с Esc или при щракване извън менюто
    // Close with Esc or a click outside the menu
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { close(); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) { return; }
      // Самият бутон се грижи за себе си; смяната на езика не бива да затваря менюто.
      // The toggle handles itself; switching language should not close the menu.
      if (e.target.closest('.navtoggle') || e.target.closest('.langswitch')) { return; }
      // Връзките в менюто вече се обработват по-горе.
      // Links inside the menu are handled above.
      if (e.target.closest('.nav__links')) { return; }
      // Всичко останало — включително марката и бутона „Подай сигнал“ — затваря менюто.
      // Everything else — the brand and the report button included — closes it.
      close();
    });
  }

  /* ---------- 4. Табове / tabs -------------------------------------- */

  function initTabs() {
    var groups = document.querySelectorAll('[data-tabs]');
    for (var g = 0; g < groups.length; g++) {
      (function (group) {
        var buttons = group.querySelectorAll('.tabs__btn');
        var panels = group.querySelectorAll('.tabs__panel');

        function select(index) {
          for (var i = 0; i < buttons.length; i++) {
            var on = i === index;
            buttons[i].setAttribute('aria-selected', String(on));
            buttons[i].setAttribute('tabindex', on ? '0' : '-1');
            if (panels[i]) { panels[i].hidden = !on; }
          }
        }

        for (var i = 0; i < buttons.length; i++) {
          (function (idx) {
            buttons[idx].addEventListener('click', function () {
              select(idx);
              if (history.replaceState && buttons[idx].dataset.hash) {
                history.replaceState(null, '', '#' + buttons[idx].dataset.hash);
              }
              // Читателят остава при самите раздели: страницата не скача
              // нито нагоре, нито към новия панел.
              // The reader stays where the tabs are: the page jumps neither to
              // the top nor down to the new panel.
            });
            buttons[idx].addEventListener('keydown', function (e) {
              var next = null;
              if (e.key === 'ArrowRight') { next = (idx + 1) % buttons.length; }
              if (e.key === 'ArrowLeft') { next = (idx - 1 + buttons.length) % buttons.length; }
              if (next !== null) { e.preventDefault(); select(next); buttons[next].focus(); }
            });
          })(i);
        }

        // Отваряне по адрес #hash / open from URL hash
        var hash = window.location.hash.replace('#', '');
        var start = 0;
        if (hash) {
          for (var j = 0; j < buttons.length; j++) {
            if (buttons[j].dataset.hash === hash) { start = j; }
          }
        }
        select(start);
      })(groups[g]);
    }
  }

  /* ---------- 5. Разгъване на новини / expandable articles ---------- */

  function setExpandLabel(btn, open) {
    var labels = btn.querySelectorAll('[data-label-open]');
    for (var i = 0; i < labels.length; i++) {
      labels[i].textContent = labels[i].getAttribute(open ? 'data-label-close' : 'data-label-open');
    }
  }

  function initExpanders() {
    var buttons = document.querySelectorAll('[data-expand]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var target = document.getElementById(this.getAttribute('data-expand'));
        if (!target) { return; }
        var open = target.hidden;
        target.hidden = !open;
        this.setAttribute('aria-expanded', String(open));
        setExpandLabel(this, open);
        if (!open) { this.scrollIntoView({ block: 'nearest' }); }
      });
    }
  }

  /* ---------- 6. Бутон „нагоре“ / back to top ----------------------- */

  function initToTop() {
    var btn = document.querySelector('.totop');
    if (!btn) { return; }
    var ticking = false;
    function update() {
      btn.classList.toggle('is-visible', window.scrollY > 700);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    update();
  }

  /* ---------- 7. Ротация на снимки / photo carousel ------------------ */

  function initCarousel() {
    var root = document.querySelector('[data-carousel]');
    if (!root) { return; }
    var track = root.querySelector('.carousel__track');
    var slides = root.querySelectorAll('.slide');
    var dotsBox = root.querySelector('.carousel__dots');
    var prev = root.querySelector('[data-car="prev"]');
    var next = root.querySelector('[data-car="next"]');
    if (!track || !slides.length) { return; }

    var timer = null;
    var paused = false;

    function perView() {
      var w = slides[0].getBoundingClientRect().width;
      return Math.max(1, Math.round(track.clientWidth / (w + 16)));
    }
    function pages() { return Math.max(1, slides.length - perView() + 1); }
    function current() {
      var step = slides[0].getBoundingClientRect().width + 16;
      return Math.round(track.scrollLeft / step);
    }
    function goTo(i) {
      var step = slides[0].getBoundingClientRect().width + 16;
      track.scrollTo({ left: i * step, behavior: 'smooth' });
    }

    // Когато всички снимки се виждат наведнъж, стрелките и точките нямат
    // какво да въртят и само объркват; затова се скриват.
    // When every picture is visible at once the arrows and dots have nothing
    // to move and only confuse, so they are hidden.
    function scrollable() {
      return track.scrollWidth - track.clientWidth > 8;
    }
    function setControls() {
      var on = scrollable();
      if (prev) { prev.hidden = !on; }
      if (next) { next.hidden = !on; }
      if (dotsBox) { dotsBox.hidden = !on; }
      return on;
    }

    // Точки / dots
    function buildDots() {
      dotsBox.innerHTML = '';
      if (!setControls()) { return; }
      for (var i = 0; i < pages(); i++) {
        (function (idx) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('role', 'tab');
          b.setAttribute('aria-label', String(idx + 1));
          b.addEventListener('click', function () { goTo(idx); restart(); });
          dotsBox.appendChild(b);
        })(i);
      }
      sync();
    }
    function sync() {
      if (!dotsBox.querySelectorAll('button').length) { return; }
      var c = current();
      var dots = dotsBox.querySelectorAll('button');
      for (var i = 0; i < dots.length; i++) {
        dots[i].setAttribute('aria-selected', String(i === c));
      }
      if (prev) { prev.disabled = c <= 0; }
      if (next) { next.disabled = c >= pages() - 1; }
    }

    if (prev) { prev.addEventListener('click', function () { goTo(Math.max(0, current() - 1)); restart(); }); }
    if (next) { next.addEventListener('click', function () { goTo(Math.min(pages() - 1, current() + 1)); restart(); }); }

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(function () { sync(); ticking = false; }); ticking = true; }
    }, { passive: true });

    // Автоматично превъртане, спира при посягане / autoplay, stops on interaction
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function tick() {
      if (paused || document.hidden || !scrollable()) { return; }
      var c = current();
      goTo(c >= pages() - 1 ? 0 : c + 1);
    }
    function start() { if (!reduce && !timer) { timer = window.setInterval(tick, 5500); } }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
    function restart() { stop(); start(); }

    root.addEventListener('mouseenter', function () { paused = true; });
    root.addEventListener('mouseleave', function () { paused = false; });
    root.addEventListener('focusin', function () { paused = true; });
    root.addEventListener('focusout', function () { paused = false; });
    track.addEventListener('touchstart', function () { paused = true; }, { passive: true });

    window.addEventListener('resize', function () { buildDots(); });
    buildDots();
    start();
  }

  /* ---------- 8. Формуляр за сигнал / report form -------------------- */

  function initReportForm() {
    var form = document.getElementById('sigform');
    if (!form) { return; }

    var endpoint = form.getAttribute('data-endpoint') || '';
    var sel = document.getElementById('f-region');
    var status = document.getElementById('formstatus');
    var stepper = document.getElementById('stepper');
    var steps = form.querySelectorAll('.formstep');
    var backBtn = document.getElementById('backbtn');
    var nextBtn = document.getElementById('nextbtn');
    var sendBtn = document.getElementById('sendbtn');
    var done = document.getElementById('sigdone');
    var cur = 1;

    function lang() { return curLang(); }
    function t(bg, en) { return lang() === 'en' ? en : bg; }
    function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
    function say(msg, ok) {
      status.textContent = msg || '';
      status.style.color = ok ? 'var(--ink-2)' : 'var(--red)';
    }

    /* ----- коя дирекция получава сигнала / which directorate receives it ----- */

    function regionOpt() {
      var o = sel.options[sel.selectedIndex];
      return (o && o.value) ? o : null;
    }

    function caseInput() {
      return form.querySelector('input[name="case"]:checked');
    }

    function recipient() {
      var o = regionOpt();
      // Решава мястото на случая, не видът му: област -> нейната ОДМВР,
      // „В интернет“ -> „Киберпрестъпност“, „Не съм сигурен“ -> приемната.
      // The place decides, not the type: a region goes to its own directorate,
      // "Online" to the Cybercrime Directorate, "Not sure" to the reception.
      if (!o) { return null; }
      if (o.getAttribute('data-nodir') === '1') {
        return {
          mail: o.getAttribute('data-mail') || '',
          dir: o.getAttribute('data-dir' + lang()) || o.getAttribute('data-dirbg') || ''
        };
      }
      return {
        mail: o.getAttribute('data-mail') || '',
        dir: (lang() === 'en' ? 'Regional Directorate ' : 'ОДМВР ') +
             (o.getAttribute('data-' + lang()) || o.getAttribute('data-bg') || '')
      };
    }

    /* ----- етикетите в падащите менюта следват езика ----- */
    /* ----- the dropdown labels follow the language ----- */

    function syncOptions() {
      var lists = [sel, document.getElementById('f-relation')];
      for (var k = 0; k < lists.length; k++) {
        var s = lists[k];
        if (!s) { continue; }
        for (var i = 0; i < s.options.length; i++) {
          var o = s.options[i];
          var v = o.value
            ? (o.getAttribute('data-' + lang()) || o.getAttribute('data-bg'))
            : (o.getAttribute('data-ph-' + lang()) || o.getAttribute('data-ph-bg'));
          if (v) { o.textContent = v; }
        }
      }
    }
    syncOptions();
    document.addEventListener('click', function (e) {
      if (e.target.closest('.langswitch')) {
        window.setTimeout(function () {
          syncOptions();
          renderShots();
          refreshLinkRows();
          if (cur === 3) { fillReview(); }
        }, 0);
      }
    });

    /* ----- движението между стъпките / moving between the steps ----- */

    function show(n, quiet) {
      cur = n;
      for (var i = 0; i < steps.length; i++) {
        steps[i].hidden = (Number(steps[i].getAttribute('data-step')) !== n);
      }
      var items = stepper.querySelectorAll('.stepper__i');
      for (var j = 0; j < items.length; j++) {
        var d = Number(items[j].getAttribute('data-step'));
        items[j].classList.toggle('is-on', d === n);
        items[j].classList.toggle('is-done', d < n);
        if (d === n) { items[j].setAttribute('aria-current', 'step'); }
        else { items[j].removeAttribute('aria-current'); }
      }
      backBtn.hidden = (n === 1);
      nextBtn.hidden = (n === 3);
      sendBtn.hidden = (n !== 3);
      say('');
      if (n === 3) { fillReview(); }
      // При първото показване не местим нито фокуса, нито страницата.
      // On the first render we move neither the focus nor the page.
      if (quiet) { return; }
      var head = form.querySelector('.formstep:not([hidden]) .formstep__head h2');
      if (head) { head.setAttribute('tabindex', '-1'); head.focus({ preventScroll: true }); }
      var box = document.querySelector('.formwrap');
      if (box) {
        var y = box.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
      }
    }

    function prefersReduced() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function focusFail(id, msg) {
      var el = document.getElementById(id);
      if (el) { el.focus(); el.setAttribute('aria-invalid', 'true'); }
      say(msg, false);
      return false;
    }

    function clearInvalid() {
      var marked = form.querySelectorAll('[aria-invalid]');
      for (var i = 0; i < marked.length; i++) { marked[i].removeAttribute('aria-invalid'); }
    }

    function checkStep(n) {
      clearInvalid();
      if (n === 1) {
        if (!caseInput()) {
          var first = document.getElementById('case-online');
          if (first) { first.focus(); }
          return (say(t('Моля, изберете вида на случая.', 'Please choose the type of case.'), false), false);
        }
        if (!val('f-relation')) {
          return focusFail('f-relation', t('Моля, посочете каква е връзката ви със случая.',
                                           'Please say what your connection to the case is.'));
        }
        return true;
      }
      if (n === 2) {
        if (!val('f-region')) {
          return focusFail('f-region', t('Моля, изберете област.', 'Please choose a region.'));
        }
        if (val('f-what').length < 20) {
          return focusFail('f-what', t('Моля, опишете какво се е случило, поне с две изречения.',
                                       'Please describe what happened, in at least two sentences.'));
        }
        var bad = badLink();
        if (bad) {
          bad.focus(); bad.setAttribute('aria-invalid', 'true');
          return (say(t('Връзката трябва да започва с http:// или https://',
                        'A link has to start with http:// or https://'), false), false);
        }
        if (!val('f-name') || val('f-name').split(/\s+/).length < 2) {
          return focusFail('f-name', t('Моля, въведете трите си имена.', 'Please enter your full name.'));
        }
        if ((val('f-phone').match(/\d/g) || []).length < 6) {
          return focusFail('f-phone', t('Моля, въведете валиден телефон за връзка.',
                                        'Please enter a valid contact phone number.'));
        }
        if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(val('f-email'))) {
          return focusFail('f-email', t('Моля, въведете валиден адрес на електронна поща.',
                                        'Please enter a valid e-mail address.'));
        }
        var age = val('f-age');
        if (age && !/^\d{1,3}$/.test(age)) {
          return focusFail('f-age', t('Възрастта се попълва с цифри.', 'The age is entered in digits.'));
        }
        var fp = filesProblem();
        if (fp) {
          var dcl = document.getElementById('f-imgdecl');
          if (dcl && !dcl.checked && !declBox.hidden) { dcl.focus(); }
          return (say(fp, false), false);
        }
        return true;
      }
      var acc = document.getElementById('f-accept');
      if (acc && !acc.checked) {
        acc.focus();
        return (say(t('Моля, потвърдете, че сте запознат/а с последиците от неверен сигнал.',
                      'Please confirm that you have read the consequences of a false report.'), false), false);
      }
      return true;
    }

    nextBtn.addEventListener('click', function () { if (checkStep(cur)) { show(cur + 1); } });
    backBtn.addEventListener('click', function () { show(Math.max(1, cur - 1)); });

    // Избраната карта води направо към следващата стъпка при двойно натискане
    // на „Напред“, затова само изчистваме съобщението.
    // Choosing a card clears any standing error message.
    var radios = form.querySelectorAll('input[name="case"]');
    for (var r = 0; r < radios.length; r++) {
      radios[r].addEventListener('change', function () { say(''); });
    }

    /* ----- връзките / the links ----- */

    var linkList = document.getElementById('linklist');
    var addLink = document.getElementById('addlink');

    function linkInputs() { return linkList.querySelectorAll('.linkinput'); }

    function badLink() {
      var ins = linkInputs();
      for (var i = 0; i < ins.length; i++) {
        var v = ins[i].value.trim();
        if (v && !/^https?:\/\/[^\s]+\.[^\s]+/i.test(v)) { return ins[i]; }
      }
      return null;
    }

    function refreshLinkRows() {
      var rows = linkList.querySelectorAll('.linkrow');
      for (var i = 0; i < rows.length; i++) {
        rows[i].querySelector('.linkrow__rm').hidden = (rows.length === 1);
        rows[i].querySelector('.linkinput').setAttribute(
          'aria-label', t('Връзка ', 'Link ') + (i + 1));
      }
      if (addLink) { addLink.hidden = (rows.length >= 5); }
    }

    if (addLink) {
      addLink.addEventListener('click', function () {
        var row = linkList.querySelector('.linkrow').cloneNode(true);
        row.querySelector('.linkinput').value = '';
        linkList.appendChild(row);
        refreshLinkRows();
        row.querySelector('.linkinput').focus();
      });
    }
    linkList.addEventListener('click', function (e) {
      var rm = e.target.closest('.linkrow__rm');
      if (!rm) { return; }
      var rows = linkList.querySelectorAll('.linkrow');
      if (rows.length > 1) { rm.closest('.linkrow').remove(); refreshLinkRows(); }
    });
    refreshLinkRows();

    /* ----- снимки към сигнала / the images with the report ----- */

    var MAX_FILES = 5;
    var MAX_BYTES = Math.round(1.5 * 1024 * 1024);   // след прекодирането
    var MAX_SIDE = 2000;                              // по-дългата страна в пиксели
    // Видеата вървят като прикачени файлове в самото писмо, а то не може да
    // мине 40 MB; затова два файла и 10 MB общо, след кодирането в base64 това
    // е около 14 MB.
    // Videos travel as attachments inside the letter itself, which cannot
    // exceed 40 MB; hence two files and 10 MB in total — about 14 MB once
    // base64-encoded.
    var MAX_VIDEOS = 2;
    var MAX_VIDEO_BYTES = 10 * 1024 * 1024;
    var VIDEO_RE = /^video\/(mp4|webm|quicktime|x-m4v)$/i;
    var shots = [];                                   // [{name, type, blob, url, kind}]

    var fileInput = document.getElementById('f-files');
    var dropBox = document.getElementById('drop');
    var shotList = document.getElementById('shots');
    var shotNote = document.getElementById('shots-note');
    var declBox = document.getElementById('imgdecl');

    function kb(n) {
      if (n >= 1024 * 1024) { return (n / 1024 / 1024).toFixed(1) + ' MB'; }
      return Math.max(1, Math.round(n / 1024)) + ' KB';
    }

    // Прекодирането изхвърля всичко освен самата картина: скритите данни в
    // файла (включително мястото на снимане) и всичко, закачено след края на
    // изображението, не оцеляват.
    // Re-encoding throws away everything but the picture itself: the hidden
    // data inside the file (including where it was taken) and anything
    // appended after the end of the image do not survive.
    function reencode(file) {
      return new Promise(function (resolve, reject) {
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          URL.revokeObjectURL(url);
          var w = img.naturalWidth, h = img.naturalHeight;
          if (!w || !h) { reject(new Error('empty')); return; }
          var scale = Math.min(1, MAX_SIDE / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * scale));
          var ch = Math.max(1, Math.round(h * scale));
          var cv = document.createElement('canvas');
          cv.width = cw; cv.height = ch;
          var cx = cv.getContext('2d');
          cx.drawImage(img, 0, 0, cw, ch);
          // Екранните снимки остават PNG, за да е четлив текстът по тях;
          // снимките от камера стават JPEG.
          // Screenshots stay PNG so the text on them stays readable; camera
          // photos become JPEG.
          var keepPng = /png/i.test(file.type);
          var done = function (blob) {
            if (!blob) { reject(new Error('encode')); return; }
            if (blob.size > MAX_BYTES && keepPng) {
              cv.toBlob(function (jpg) {
                resolve(jpg && jpg.size < blob.size ? jpg : blob);
              }, 'image/jpeg', 0.85);
              return;
            }
            resolve(blob);
          };
          if (keepPng) { cv.toBlob(done, 'image/png'); }
          else { cv.toBlob(done, 'image/jpeg', 0.82); }
        };
        img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
        img.src = url;
      });
    }

    function tooBig(s) {
      return s.kind === 'video' ? s.blob.size > MAX_VIDEO_BYTES : s.blob.size > MAX_BYTES;
    }

    function renderShots() {
      shotList.innerHTML = '';
      for (var i = 0; i < shots.length; i++) {
        (function (s, idx) {
          var li = document.createElement('li');
          li.className = 'shot' + (tooBig(s) ? ' is-bad' : '');
          var im;
          if (s.kind === 'video') {
            im = document.createElement('span');
            im.className = 'shot__img shot__img--video';
            im.setAttribute('aria-hidden', 'true');
            im.textContent = 'MP4';
          } else {
            im = document.createElement('img');
            im.className = 'shot__img'; im.src = s.url; im.alt = '';
          }
          var meta = document.createElement('div');
          meta.className = 'shot__meta';
          var nm = document.createElement('span');
          nm.className = 'shot__name'; nm.textContent = s.name;
          var sz = document.createElement('span');
          sz.className = 'shot__size';
          sz.textContent = tooBig(s)
            ? t('твърде голям (' + kb(s.blob.size) + '), махнете го',
                'too large (' + kb(s.blob.size) + '), please remove it')
            : kb(s.blob.size);
          meta.appendChild(nm); meta.appendChild(sz);
          var rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'btn btn--ghost btn--sm shot__rm';
          rm.textContent = '\u00d7';
          rm.setAttribute('aria-label', t('Махни ', 'Remove ') + s.name);
          rm.addEventListener('click', function () {
            if (shots[idx].url) { URL.revokeObjectURL(shots[idx].url); }
            shots.splice(idx, 1);
            renderShots();
          });
          li.appendChild(im); li.appendChild(meta); li.appendChild(rm);
          shotList.appendChild(li);
        })(shots[i], i);
      }
      var total = shots.reduce(function (a, s) { return a + s.blob.size; }, 0);
      var pics = countKind('image'), vids = countKind('video');
      shotNote.textContent = shots.length
        ? t(pics + ' от ' + MAX_FILES + ' снимки, ' + vids + ' от ' + MAX_VIDEOS + ' видеа · общо ' + kb(total),
            pics + ' of ' + MAX_FILES + ' images, ' + vids + ' of ' + MAX_VIDEOS + ' videos · ' + kb(total) + ' in total')
        : '';
      if (declBox) {
        declBox.hidden = shots.length === 0;
        if (!shots.length) { document.getElementById('f-imgdecl').checked = false; }
      }
      if (fileInput) { fileInput.disabled = pics >= MAX_FILES && vids >= MAX_VIDEOS; }
    }

    function countKind(kind) {
      var n = 0;
      for (var i = 0; i < shots.length; i++) { if (shots[i].kind === kind) { n++; } }
      return n;
    }

    function addFiles(list) {
      var queue = [];
      for (var i = 0; i < list.length; i++) { queue.push(list[i]); }
      var skipped = 0;
      var next = function () {
        if (!queue.length) {
          renderShots();
          if (skipped) {
            say(t('Приемат се снимки (PNG, JPEG, WebP), най-много ' + MAX_FILES + ', и видеа (MP4, WebM, MOV), '
                  + 'най-много ' + MAX_VIDEOS + ' и до ' + kb(MAX_VIDEO_BYTES) + ' общо.',
                  'Images (PNG, JPEG, WebP) up to ' + MAX_FILES + ' and videos (MP4, WebM, MOV) up to '
                  + MAX_VIDEOS + ' and ' + kb(MAX_VIDEO_BYTES) + ' in total are accepted.'), false);
          }
          return;
        }
        var f = queue.shift();
        if (VIDEO_RE.test(f.type)) {
          // Видеото не може да бъде прекодирано в браузъра: приема се както е,
          // само се проверява големината.
          // A video cannot be re-encoded in the browser: it is taken as it is,
          // only its size is checked.
          var vtotal = 0;
          for (var vi = 0; vi < shots.length; vi++) {
            if (shots[vi].kind === 'video') { vtotal += shots[vi].blob.size; }
          }
          if (countKind('video') >= MAX_VIDEOS || vtotal + f.size > MAX_VIDEO_BYTES) {
            skipped++; next(); return;
          }
          shots.push({
            name: (f.name || 'video').slice(0, 60),
            type: f.type,
            blob: f,
            url: '',
            kind: 'video'
          });
          next();
          return;
        }
        if (countKind('image') >= MAX_FILES || !/^image\/(png|jpe?g|webp)$/i.test(f.type)) {
          skipped++; next(); return;
        }
        reencode(f).then(function (blob) {
          var ext = blob.type === 'image/png' ? 'png' : 'jpg';
          shots.push({
            name: (f.name || 'image').replace(/\.[^.]+$/, '').slice(0, 40) + '.' + ext,
            type: blob.type,
            blob: blob,
            url: URL.createObjectURL(blob),
            kind: 'image'
          });
          next();
        }).catch(function () { skipped++; next(); });
      };
      next();
    }

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        addFiles(this.files);
        this.value = '';
      });
      ['dragenter', 'dragover'].forEach(function (ev) {
        dropBox.addEventListener(ev, function (e) { e.preventDefault(); dropBox.classList.add('is-over'); });
      });
      ['dragleave', 'drop'].forEach(function (ev) {
        dropBox.addEventListener(ev, function (e) { e.preventDefault(); dropBox.classList.remove('is-over'); });
      });
      dropBox.addEventListener('drop', function (e) {
        if (e.dataTransfer && e.dataTransfer.files) { addFiles(e.dataTransfer.files); }
      });
    }

    function filesProblem() {
      if (!shots.length) { return ''; }
      var vtotal = 0;
      for (var i = 0; i < shots.length; i++) {
        if (shots[i].kind === 'video') { vtotal += shots[i].blob.size; }
        if (tooBig(shots[i])) {
          return t('Файлът „' + shots[i].name + '“ е твърде голям. Махнете го или качете по-малък.',
                   'The file "' + shots[i].name + '" is too large. Remove it or upload a smaller one.');
        }
      }
      if (vtotal > MAX_VIDEO_BYTES) {
        return t('Видеата са общо ' + kb(vtotal) + '. Таванът е ' + kb(MAX_VIDEO_BYTES) + '.',
                 'The videos come to ' + kb(vtotal) + ' in total. The limit is ' + kb(MAX_VIDEO_BYTES) + '.');
      }
      var decl = document.getElementById('f-imgdecl');
      if (decl && !decl.checked) {
        return t('Моля, потвърдете декларацията за прикачените файлове.',
                 'Please confirm the declaration about the attached files.');
      }
      return '';
    }

    /* ----- броячът на описанието и ограничението на датата ----- */
    /* ----- the description counter and the date limit ----- */

    var what = document.getElementById('f-what');
    var counter = document.getElementById('what-count');
    function count() {
      if (!counter) { return; }
      var n = what.value.length;
      counter.textContent = n ? (n + ' / 5000 ·') : '';
    }
    what.addEventListener('input', count);
    count();

    var dateEl = document.getElementById('f-date');
    var todayIso = '';
    if (dateEl) {
      todayIso = isoOf(new Date());
      dateEl.setAttribute('max', todayIso);
    }

    /* ----- календарът за датата / the date calendar -----
       Полето си остава <input type="date">: то носи стойността, работи и без
       JavaScript и валидира сам_о. Календарът отгоре е само по-четимият начин
       да се избере ден.
       The field stays an <input type="date">: it holds the value, works
       without JavaScript and validates itself. The calendar on top is only
       the more legible way to pick a day. */

    function isoOf(d) {
      return d.getFullYear() + '-' +
             String(d.getMonth() + 1).padStart(2, '0') + '-' +
             String(d.getDate()).padStart(2, '0');
    }

    var MONTHS_BG = ['януари', 'февруари', 'март', 'април', 'май', 'юни',
                     'юли', 'август', 'септември', 'октомври', 'ноември', 'декември'];
    var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June',
                     'July', 'August', 'September', 'October', 'November', 'December'];
    var DOWS_BG = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'];
    var DOWS_EN = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

    var calBox = document.getElementById('f-cal');
    var calBtn = document.getElementById('f-date-btn');
    var dateWrap = document.getElementById('datefield');

    if (dateEl && calBox && calBtn && dateWrap) {
      dateWrap.classList.add('has-cal');
      calBtn.hidden = false;

      // Видимото поле става обикновено текстово и само за четене, а самата
      // стойност остава в скрито поле. Така родният дребен календар на
      // браузъра няма откъде да се отвори: единственият път е нашият.
      // The visible field becomes a plain read-only text box while the value
      // itself stays in a hidden field. That leaves the browser's own small
      // picker no way to open: ours is the only one.
      var face = document.createElement('input');
      face.type = 'text';
      face.id = 'f-date-view';
      face.className = 'datefield__view';
      face.readOnly = true;
      face.autocomplete = 'off';
      face.setAttribute('inputmode', 'none');
      dateEl.parentNode.insertBefore(face, dateEl);
      dateEl.type = 'hidden';
      var dateLabel = document.querySelector('label[for="f-date"]');
      if (dateLabel) { dateLabel.setAttribute('for', 'f-date-view'); }

      function human(iso) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
        if (!m) { return ''; }
        return m[3] + '.' + m[2] + '.' + m[1] + (lang() === 'en' ? '' : ' г.');
      }
      function syncFace() {
        face.value = human(dateEl.value);
        face.placeholder = t('дд.мм.гггг', 'dd.mm.yyyy');
      }
      function setDate(iso) {
        dateEl.value = iso;
        syncFace();
        dateEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
      syncFace();

      var view = new Date();        // показаният месец / the month on screen
      var open = false;

      function selectedDate() {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateEl.value || '');
        return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
      }

      function draw(focusIso) {
        var months = lang() === 'en' ? MONTHS_EN : MONTHS_BG;
        var dows = lang() === 'en' ? DOWS_EN : DOWS_BG;
        var y = view.getFullYear(), mo = view.getMonth();
        var first = new Date(y, mo, 1);
        var lead = (first.getDay() + 6) % 7;          // понеделник е първи
        var days = new Date(y, mo + 1, 0).getDate();
        var sel = selectedDate();
        var selIso = sel ? isoOf(sel) : '';
        var thisMonth = new Date();
        var atLatest = y === thisMonth.getFullYear() && mo === thisMonth.getMonth();

        var html = '<div class="cal__head">' +
          '<button class="cal__nav" type="button" data-cal="prev" aria-label="' +
            t('Предишен месец', 'Previous month') + '">&#8249;</button>' +
          '<div class="cal__title" aria-live="polite">' + months[mo] + ' ' + y + '</div>' +
          '<button class="cal__nav" type="button" data-cal="next"' + (atLatest ? ' disabled' : '') +
            ' aria-label="' + t('Следващ месец', 'Next month') + '">&#8250;</button>' +
          '</div><div class="cal__dows" aria-hidden="true">';
        for (var d = 0; d < 7; d++) { html += '<span class="cal__dow">' + dows[d] + '</span>'; }
        html += '</div><div class="cal__grid" role="group" aria-label="' +
                months[mo] + ' ' + y + '">';
        for (var i = 0; i < lead; i++) { html += '<span class="cal__empty"></span>'; }
        for (var day = 1; day <= days; day++) {
          var iso2 = isoOf(new Date(y, mo, day));
          var future = iso2 > todayIso;
          html += '<button class="cal__day' + (iso2 === todayIso ? ' is-today' : '') +
            '" type="button" data-iso="' + iso2 + '"' +
            (future ? ' disabled' : '') +
            ' aria-pressed="' + (iso2 === selIso ? 'true' : 'false') + '">' + day + '</button>';
        }
        html += '</div><div class="cal__foot">' +
          '<button type="button" data-cal="today">' + t('Днес', 'Today') + '</button>' +
          '<button type="button" data-cal="clear">' + t('Изчисти', 'Clear') + '</button>' +
          '</div>';
        calBox.innerHTML = html;

        if (focusIso) {
          var f = calBox.querySelector('[data-iso="' + focusIso + '"]:not([disabled])');
          if (f) { f.focus(); }
        }
      }

      function show() {
        var sel = selectedDate();
        view = sel || new Date();
        draw();
        calBox.hidden = false;
        open = true;
        calBtn.setAttribute('aria-expanded', 'true');
        var start = calBox.querySelector('[aria-pressed="true"]') ||
                    calBox.querySelector('.is-today:not([disabled])') ||
                    calBox.querySelector('.cal__day:not([disabled])');
        if (start) { start.focus(); }
      }

      function hide(back) {
        if (!open) { return; }
        calBox.hidden = true;
        open = false;
        calBtn.setAttribute('aria-expanded', 'false');
        if (back) { face.focus(); }
      }

      calBtn.addEventListener('click', function () { if (open) { hide(true); } else { show(); } });
      face.addEventListener('mousedown', function (e) { e.preventDefault(); });
      face.addEventListener('click', function () { if (!open) { show(); } });
      face.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          show();
        }
        if (e.key === 'Backspace' || e.key === 'Delete') {
          e.preventDefault();
          setDate('');
        }
      });

      calBox.addEventListener('click', function (e) {
        var day = e.target.closest ? e.target.closest('.cal__day') : null;
        if (day && !day.disabled) {
          setDate(day.getAttribute('data-iso'));
          hide(true);
          return;
        }
        var nav = e.target.closest ? e.target.closest('[data-cal]') : null;
        if (!nav) { return; }
        var what = nav.getAttribute('data-cal');
        if (what === 'prev') { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); draw(); }
        if (what === 'next') { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); draw(); }
        if (what === 'today') { setDate(todayIso); hide(true); }
        if (what === 'clear') { setDate(''); hide(true); }
      });

      calBox.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); hide(true); return; }
        var cur = e.target.getAttribute && e.target.getAttribute('data-iso');
        if (!cur) { return; }
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        var jump = { PageUp: -1, PageDown: 1 }[e.key];
        if (step === undefined && jump === undefined) { return; }
        e.preventDefault();
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cur);
        var d2 = new Date(+m[1], +m[2] - 1, +m[3]);
        if (step !== undefined) { d2.setDate(d2.getDate() + step); }
        else { d2.setMonth(d2.getMonth() + jump); }
        if (isoOf(d2) > todayIso) { return; }
        view = new Date(d2.getFullYear(), d2.getMonth(), 1);
        draw(isoOf(d2));
      });

      document.addEventListener('click', function (e) {
        if (open && !dateWrap.contains(e.target)) { hide(false); }
      });
      document.addEventListener('focusin', function (e) {
        if (open && !dateWrap.contains(e.target)) { hide(false); }
      });
      // При смяна на езика календарът се пренарисува с новите имена.
      // On a language change the calendar is redrawn with the new names.
      document.addEventListener('sd:lang', function () {
        syncFace();
        if (open) { draw(); }
      });
    }

    sel.addEventListener('change', function () {
      var o = regionOpt();
      var hint = document.getElementById('region-hint');
      var note = o ? (o.getAttribute('data-note' + lang()) || o.getAttribute('data-notebg')) : '';
      if (hint && note) { hint.textContent = note; }
      say('');
    });

    /* ----- прегледът / the review ----- */

    function values() {
      var c = caseInput();
      var rel = document.getElementById('f-relation');
      var relOpt = rel.options[rel.selectedIndex];
      var o = regionOpt();
      var links = [];
      var ins = linkInputs();
      for (var i = 0; i < ins.length; i++) {
        if (ins[i].value.trim()) { links.push(ins[i].value.trim()); }
      }
      return {
        caseId: c ? c.value : '',
        caseLabel: c ? (c.getAttribute('data-' + lang()) || c.getAttribute('data-bg')) : '',
        relationId: rel.value,
        relationLabel: relOpt ? (relOpt.getAttribute('data-' + lang()) || relOpt.getAttribute('data-bg') || relOpt.textContent) : '',
        regionId: o ? o.value : '',
        region: o ? (o.getAttribute('data-bg') || '') : '',
        regionLabel: o ? (o.getAttribute('data-' + lang()) || o.getAttribute('data-bg')) : '',
        place: val('f-place'),
        date: val('f-date'),
        when: val('f-when'),
        what: val('f-what'),
        links: links,
        name: val('f-name'),
        phone: val('f-phone'),
        email: val('f-email'),
        age: val('f-age'),
        lang: lang()
      };
    }

    function fillReview() {
      var v = values();
      var rec = recipient();
      document.getElementById('rv-dir').textContent = rec ? rec.dir : '—';
      document.getElementById('rv-mail').textContent = rec ? rec.mail : '—';

      var rows = [
        [t('Вид на случая', 'Type of case'), v.caseLabel],
        [t('Връзка със случая', 'Your connection'), v.relationLabel],
        [t('Област', 'Region'), v.regionLabel],
        [t('Място', 'Place'), v.place],
        [t('Дата', 'Date'), v.date],
        [t('Час или период', 'Time or period'), v.when],
        [t('Какво се е случило', 'What happened'), v.what],
        [t('Връзки', 'Links'), v.links.join('\n')],
        [t('Снимки', 'Images'), shots.map(function (s) { return s.name; }).join('\n')],
        [t('Три имена', 'Full name'), v.name],
        [t('Телефон', 'Phone'), v.phone],
        [t('Електронна поща', 'E-mail'), v.email],
        [t('Възраст на подателя', 'Your age'), v.age]
      ];
      var out = '';
      for (var i = 0; i < rows.length; i++) {
        if (!rows[i][1]) { continue; }
        out += '<dt>' + esc(rows[i][0]) + '</dt><dd>' + esc(rows[i][1]) + '</dd>';
      }
      document.getElementById('review').innerHTML = out;
    }

    function esc(s) {
      return String(s).replace(/[&<>"]/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
      });
    }

    /* ----- текстът на сигнала (и за писмото, и за копирането) ----- */
    /* ----- the report text, for the letter and for copying ----- */

    function buildText(ref) {
      var v = values();
      var rec = recipient();
      var L = lang() === 'en';
      var out = [];
      out.push(L ? 'REPORT OF VIOLENCE OR AGGRESSION INVOLVING A CHILD'
                 : 'СИГНАЛ ЗА НАСИЛИЕ ИЛИ АГРЕСИЯ, СВЪРЗАНИ С ДЕТЕ');
      if (ref) { out.push((L ? 'Reference: ' : 'Номер: ') + ref); }
      out.push('');
      out.push((L ? 'To: ' : 'До: ') + (rec ? rec.dir + ' <' + rec.mail + '>' : '—'));
      out.push((L ? 'Type of case: ' : 'Вид на случая: ') + v.caseLabel);
      out.push((L ? 'Reporter\u2019s connection: ' : 'Връзка на подателя: ') + v.relationLabel);
      out.push('');
      out.push((L ? 'Region: ' : 'Област: ') + v.regionLabel);
      if (v.place) { out.push((L ? 'Place: ' : 'Място: ') + v.place); }
      if (v.date) { out.push((L ? 'Date: ' : 'Дата: ') + v.date); }
      if (v.when) { out.push((L ? 'Time: ' : 'Час: ') + v.when); }
      out.push('');
      out.push(L ? 'What happened:' : 'Какво се е случило:');
      out.push(v.what);
      if (v.links.length) {
        out.push('');
        out.push(L ? 'Links:' : 'Връзки:');
        for (var i = 0; i < v.links.length; i++) { out.push('  ' + v.links[i]); }
      }
      if (shots.length) {
        out.push('');
        out.push(L ? 'Attached images:' : 'Прикачени снимки:');
        for (var k = 0; k < shots.length; k++) { out.push('  ' + shots[k].name); }
      }
      out.push('');
      out.push(L ? 'Submitted by:' : 'Подател:');
      out.push('  ' + (L ? 'Name: ' : 'Три имена: ') + v.name);
      out.push('  ' + (L ? 'Phone: ' : 'Телефон: ') + v.phone);
      out.push('  ' + (L ? 'E-mail: ' : 'Електронна поща: ') + v.email);
      if (v.age) { out.push('  ' + (L ? 'Age: ' : 'Възраст: ') + v.age); }
      out.push('');
      out.push(L ? 'I confirm that the details above are true and that I am aware of the liability for a false report.'
                 : 'Потвърждавам, че посочените данни са верни и че съм запознат/а с отговорността за неверен сигнал.');
      out.push('');
      out.push(L ? '\u2014 Prepared via spasidete.bg' : '\u2014 Подготвено чрез spasidete.bg');
      return out.join('\n');
    }

    /* ----- изпращане / sending ----- */

    function turnstileToken() {
      var el = form.querySelector('[name="cf-turnstile-response"]');
      return el ? el.value : '';
    }

    function showDone(ref, rec, viaMail) {
      var v = values();
      form.hidden = true;
      done.hidden = false;
      document.getElementById('done-lede').textContent = viaMail
        ? t('Писмото е отворено в пощенската ви програма. Прегледайте го и натиснете „Изпрати“ там, за да стигне до дирекцията.' +
            (shots.length ? ' Снимките не могат да тръгнат по този път, прикачете ги към писмото на ръка.' : ''),
            'The letter has been opened in your mail program. Review it and press Send there so it reaches the directorate.' +
            (shots.length ? ' The images cannot travel this way, so attach them to the letter yourself.' : ''))
        : t('Сигналът е изпратен до дежурната част. Копие е на път към вашата електронна поща.',
            'The report has been sent to the duty unit. A copy is on its way to your e-mail address.');
      var rows = [];
      if (ref) { rows.push([t('Номер на сигнала', 'Reference number'), ref]); }
      rows.push([t('Получател', 'Recipient'), rec ? rec.dir : '—']);
      rows.push([t('Вид на случая', 'Type of case'), v.caseLabel]);
      rows.push([t('Подател', 'Submitted by'), v.name + ' · ' + v.email]);
      var out = '';
      for (var i = 0; i < rows.length; i++) {
        out += '<dt>' + esc(rows[i][0]) + '</dt><dd>' + esc(rows[i][1]) + '</dd>';
      }
      document.getElementById('done-meta').innerHTML = out;
      done.focus();
      window.scrollTo({ top: done.getBoundingClientRect().top + window.pageYOffset - 90,
                        behavior: prefersReduced() ? 'auto' : 'smooth' });
      var copy = document.getElementById('copydone');
      if (copy) {
        copy.onclick = function () {
          copyText(buildText(ref), function () {
            say(t('Текстът е копиран.', 'The text has been copied.'), true);
          });
        };
      }
    }

    function sendByMail(rec) {
      // Пощенската програма не приема прикачени файлове през mailto:, затова
      // при резервния път снимките остават при подателя.
      // A mail program takes no attachments through mailto:, so on the
      // fallback path the images stay with the sender.
      // Резервният път: писмо от пощенската програма на посетителя.
      // The fallback: a letter from the visitor's own mail program.
      var v = values();
      var subj = t('Сигнал за насилие/агресия над дете — ', 'Report of violence/aggression against a child — ') +
                 (rec ? rec.dir : '');
      var href = 'mailto:' + (rec ? rec.mail : '') +
                 '?subject=' + encodeURIComponent(subj) +
                 '&body=' + encodeURIComponent(buildText(''));
      if (href.length > 6000) {
        say(t('Описанието е твърде дълго за автоматично писмо. Натиснете „Изпрати сигнала“ отново или копирайте текста и го изпратете на ' + (rec ? rec.mail : '') + '.',
              'The description is too long for an automatic letter. Copy the text and send it to ' + (rec ? rec.mail : '') + '.'), false);
        return false;
      }
      var a = document.createElement('a');
      a.href = href; a.style.display = 'none';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      return true;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!checkStep(1)) { show(1); return; }
      if (!checkStep(2)) { show(2); return; }
      if (!checkStep(3)) { return; }

      var rec = recipient();
      if (!rec || !rec.mail) {
        say(t('Не можах да определя получателя. Проверете избраната област.',
              'The recipient could not be determined. Check the region you chose.'), false);
        return;
      }

      if (!endpoint) { if (sendByMail(rec)) { showDone('', rec, true); } return; }

      sendBtn.disabled = true;
      backBtn.disabled = true;
      say(t('Изпращане…', 'Sending…'), true);

      var payload = values();
      // Получателят се определя в Worker-а по вида на случая и областта;
      // тук го пращаме само за сведение в дневника.
      // The recipient is decided in the Worker from the case and the region;
      // it goes along only for the record.
      payload.recipient = rec.mail;
      payload.token = turnstileToken();
      var dcl = document.getElementById('f-imgdecl');
      payload.imgdecl = !!(dcl && dcl.checked);

      // Снимките вървят като multipart; без тях пращаме същия JSON под
      // името „report“, за да е един и същ пътят от страната на Worker-а.
      // The images go as multipart; without them the same JSON goes under the
      // name "report", so the Worker has a single path to handle.
      var fd = new FormData();
      fd.append('report', JSON.stringify(payload));
      for (var si = 0; si < shots.length; si++) {
        fd.append('file' + si, shots[si].blob, shots[si].name);
      }

      var ctrl = ('AbortController' in window) ? new AbortController() : null;
      var timer = window.setTimeout(function () { if (ctrl) { ctrl.abort(); } }, 45000);

      fetch(endpoint, {
        method: 'POST',
        body: fd,
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().then(function (data) { return { ok: r.ok, data: data }; });
      }).then(function (res) {
        window.clearTimeout(timer);
        sendBtn.disabled = false; backBtn.disabled = false;
        if (res.ok && res.data && res.data.ok) {
          showDone(res.data.ref || '', rec, false);
          return;
        }
        var msg = (res.data && res.data.error === 'captcha')
          ? t('Проверката за робот не мина. Презаредете страницата и опитайте пак.',
              'The robot check did not pass. Reload the page and try again.')
          : t('Изпращането не успя. Отварям писмото в пощенската ви програма.',
              'Sending failed. Opening the letter in your mail program instead.');
        say(msg, false);
        if (!res.data || res.data.error !== 'captcha') {
          if (sendByMail(rec)) { showDone('', rec, true); }
        }
      }).catch(function () {
        window.clearTimeout(timer);
        sendBtn.disabled = false; backBtn.disabled = false;
        say(t('Изпращането не успя. Отварям писмото в пощенската ви програма.',
              'Sending failed. Opening the letter in your mail program instead.'), false);
        if (sendByMail(rec)) { showDone('', rec, true); }
      });
    });

    function copyText(text, ondone) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ondone, function () { fallbackCopy(text, ondone); });
      } else {
        fallbackCopy(text, ondone);
      }
    }

    function fallbackCopy(text, ondone) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); ondone(); }
      catch (e) { say(t('Копирането не бе успешно, маркирайте текста ръчно.',
                        'Copying failed, please select the text manually.'), false); }
      document.body.removeChild(ta);
    }

    show(1, true);
  }

  /* ---------- 9. Видео при поискване / click-to-load video ----------- */

  function initVideoFacade() {
    var boxes = document.querySelectorAll('.videofacade[data-yt]');

    // YouTube отказва да се вгражда, когато страницата е отворена направо от диска
    // (адрес file://) — тогава източникът на страницата е „null“ и плейърът
    // показва „Video unavailable“. В този случай отваряме видеото в YouTube.
    // YouTube refuses to embed when the page is opened straight from disk (a
    // file:// address): the page's origin is then "null" and the player shows
    // "Video unavailable". In that case we open the video on YouTube instead.
    var canEmbed = window.location.protocol === 'http:' ||
                   window.location.protocol === 'https:';

    for (var i = 0; i < boxes.length; i++) {
      (function (box) {
        var btn = box.querySelector('.videofacade__btn');
        var id = box.getAttribute('data-yt');
        if (!btn || !id) { return; }
        var watch = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);

        btn.addEventListener('click', function () {
          if (!canEmbed) { window.open(watch, '_blank', 'noopener'); return; }

          var frame = document.createElement('iframe');
          frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
                      '?autoplay=1&rel=0&playsinline=1';
          frame.title = box.getAttribute('data-title') || 'video';
          frame.setAttribute('allow',
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
          frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
          frame.setAttribute('allowfullscreen', '');
          frame.setAttribute('loading', 'eager');
          box.innerHTML = '';
          box.appendChild(frame);
          box.classList.add('is-playing');
          box.style.cursor = 'default';
          frame.focus();
        });

        // Подсказката под бутона казва какво ще стане и води към YouTube,
        // ако плейърът откаже да тръгне.
        // The hint under the button says what will happen and leads to YouTube
        // if the player refuses to start.
        var hint = box.querySelector('.videofacade__hint');
        if (hint && !canEmbed) {
          hint.innerHTML = '<span lang="bg">Отваря се в YouTube в нов раздел</span>' +
                           '<span lang="en">Opens on YouTube in a new tab</span>';
        }

      })(boxes[i]);
    }
  }

  /* ---------- 10. Текуща година / current year ---------------------- */

  function initYear() {
    var els = document.querySelectorAll('[data-year]');
    for (var i = 0; i < els.length; i++) { els[i].textContent = new Date().getFullYear(); }
  }

  /* ---------- Старт / boot ------------------------------------------ */

  function boot() {
    initLang();
    initTopOnNavigate();
    initNav();
    initTabs();
    initExpanders();
    initToTop();
    initCarousel();
    initReportForm();
    initVideoFacade();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
