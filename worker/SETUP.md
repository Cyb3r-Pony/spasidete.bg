# Пускане на spasidete.bg: стъпка по стъпка

Редът има значение: всяка стъпка ползва нещо от предишната. Времето е
основно чакане за DNS.

| # | Стъпка | Къде | Време |
|---|--------|------|-------|
| 1 | Домейнът влиза в Cloudflare | регистрар + Cloudflare | 1 ч. – 24 ч. |
| 2 | Сайтът тръгва на spasidete.bg | GitHub + Cloudflare | 20 мин. |
| 3 | Resend: домейн и ключ | Resend + Cloudflare DNS | 30 мин. |
| 4 | Пощенска кутия report@spasidete.bg | Cloudflare Email Routing | 10 мин. |
| 5 | Turnstile | Cloudflare | 5 мин. |
| 6 | Worker | терминал | 10 мин. |
| 7 | Защита: WAF и лимит | Cloudflare | 15 мин. |
| 8 | Проба и пускане | — | 20 мин. |

---

## 0. Какво трябва от държателя на домейна

От човека, който държи `spasidete.bg`, трябва **едно действие и два
отговора**. Всичко останало се прави от вас, в Cloudflare, без той да
участва повече.

**Действието.** Да смени nameserver-ите на домейна при регистрара (за `.bg`
това е Register.BG или партньорът, през когото е купен) с двата, които
Cloudflare дава, когато добавите домейна. Изглеждат така:

```
ava.ns.cloudflare.com
rick.ns.cloudflare.com
```

Това е всичко при регистрара. Домейнът си остава негов — собствеността,
плащането и контактите не се пипат. Делегацията само казва кой сървър
отговаря на въпроси за зоната.

**Отговор 1: има ли вече поща на домейна?** Ако на `@spasidete.bg` пристигат
писма — тоест домейнът има MX записи — те трябва да се пренесат точно, иначе
пощата спира. Поискайте списък на MX записите и на всеки съществуващ SPF
(`TXT` на `@`, започва с `v=spf1`) и DKIM.

**Отговор 2: пълен експорт на зоната.** Cloudflare се опитва да прочете
записите сам, но не винаги хваща всичко. Поискайте експорт на зоната (BIND
файл) или екранна снимка на списъка със записи. Сверете ги в Cloudflare
**преди** да се сменят nameserver-ите.

### Готов текст за него

> Здравей, за новия сайт spasidete.bg ще ползваме Cloudflare (безплатния
> план) за DNS, кеш и защита. Трябва ми само едно нещо от теб: при
> регистрара да смениш nameserver-ите на домейна с тези два:
> `ava.ns.cloudflare.com` и `rick.ns.cloudflare.com`. Домейнът си остава на
> твое/наше име, собствеността и плащането не се променят.
> Преди това ми прати експорт на сегашната DNS зона (или снимка на
> списъка със записи), за да ги пренеса едно към едно. И ми кажи дали на
> домейна в момента пристига поща (MX записи) — ако да, ще ги пренеса
> непроменени.

### Ако nameserver-ите не могат да се сменят

Ако домейнът е на МВР и делегацията към Cloudflare е невъзможна, не всичко
отпада. Тогава държателят на домейна трябва да добави записите **ръчно**,
при сегашния DNS доставчик, а вие му давате точния списък:

| За какво | Записи |
|---|---|
| Сайтът на GitHub Pages | `A @ 185.199.108.153`, `A @ 185.199.109.153`, `A @ 185.199.110.153`, `A @ 185.199.111.153` и `CNAME www cyb3r-pony.github.io` |
| Resend | трите записа от стъпка 3 (`TXT send`, `TXT resend._domainkey`, `MX send`) плюс `TXT _dmarc` |
| Worker-ът | **не може** на `api.spasidete.bg` — Worker на собствен домейн иска зоната да е в Cloudflare |

В този случай Worker-ът живее на адрес `…workers.dev`, формулярът работи, но
заявката тръгва към чужд домейн. `REPORT_ENDPOINT` в `build.py` и
`ALLOWED_ORIGINS` в `wrangler.toml` се нагласят съответно. Turnstile и Resend
работят и без Cloudflare да държи зоната.

### Кой да е собственик на Cloudflare акаунта

Акаунтът държи DNS-а, Worker-а и ключовете. За национален портал на МВР той
трябва да е **служебен**, на институционална поща, с достъп за повече от
един човек, а не личен. Същото важи за акаунта в Resend. Смяната после е
възможна, но е излишна работа.

---

## 0б. Двете пощи на домейна

На `spasidete.bg` ще живеят две неща наведнъж: пощата, която държи админът
(`update@spasidete.bg`), и изпращането на сигналите през Resend от
`report@spasidete.bg`. Те не си пречат, защото работят на различни места.

**Входящата поща** за целия домейн върви натам, накъдето сочи единственият MX
на `spasidete.bg` — тоест при админа, за `update@` и за `report@` еднакво.
**Изпращането** през Resend не минава през MX изобщо: то стои на поддомейна
`send.spasidete.bg`.

| Име | Тип | Чие е |
|---|---|---|
| `@` | MX | входящата поща на админа |
| `@` | TXT (SPF) | неговият, **непроменен** |
| `default._domainkey` | TXT | неговият DKIM |
| `mail`, `server1` | A | неговите |
| `_dmarc` | TXT | общ за домейна |
| `send` | TXT + MX | Resend |
| `resend._domainkey` | TXT | DKIM на Resend |

Три неща, които се пропускат лесно:

- На `@` може да има **само един** запис със `v=spf1`. Той е негов и не се
  пипа; Resend не се нуждае от него, защото ползва `send`.
- `_dmarc` също е само един за домейна. Първите седмици го дръжте на `p=none`.
- `report@spasidete.bg` трябва да съществува като **forwarder** при админа.
  Изпращането не иска кутия, но върнатите писма и случайният „Reply all“
  пристигат там и иначе се губят.

Cloudflare Email Routing отпада за този домейн: то иска MX-ът на основното име
да е на Cloudflare, а той е на админа.

---

## 0в. Режимът „сайтът се обновява“

Докато трае настройката, сайтът може да стои зад бланкетна страница:

```
python3 tools/maintenance.py on     # посетителите виждат само съобщение
python3 tools/maintenance.py off    # сайтът се връща
python3 tools/maintenance.py        # показва какво е сега
```

При включен режим на всеки адрес се пише кратка страница „Сайтът се обновява“
с телефон 112 и с бутона за служебния вход, `robots.txt` става `Disallow: /`,
а истинският сайт се сглобява в папката `preview-7k3m9q2x/`. Оттам формулярът
работи напълно, включително изпращането през Worker-а, защото е на същия
домейн. Папката не е свързана отникъде и се трие при изключване.

Служебният вход на `iwol.spasidete.bg` не минава през този сайт и работи и в
двата режима.

---

## 1. Домейнът влиза в Cloudflare

1. Cloudflare → **Add a site** → `spasidete.bg` → план **Free**.
2. Cloudflare дава два nameserver-а, например `ava.ns.cloudflare.com` и
   `rick.ns.cloudflare.com`.
3. При регистрара на `.bg` домейна (Register.bg или вашия партньор) заменете
   сегашните nameserver-и с тези два. **Само това** се прави при регистрара.
4. Изчакайте зоната да стане **Active**. Cloudflare праща писмо.
5. Докато чакате: SSL/TLS → **Overview** → режим **Full (strict)**.
   При „Flexible“ GitHub Pages влиза в безкраен цикъл от пренасочвания.

> Ако домейнът е на МВР и nameserver-ите не могат да се сменят, Cloudflare
> отпада и остават два варианта: Worker-ът на адрес `…workers.dev` (работи,
> но адресът е чужд) или изпращане директно от пощенския сървър на МВР.

## 2. Сайтът тръгва на spasidete.bg

Сайтът си остава в GitHub Pages; Cloudflare стои само отпред.

1. В хранилището добавете файл `CNAME` в основната папка, с едно единствено
   съдържание:

   ```
   spasidete.bg
   ```

2. GitHub → repo → **Settings → Pages**:
   - Source: Deploy from a branch, `main`, папка `/ (root)`
   - Custom domain: `spasidete.bg` → Save
   - **Enforce HTTPS**: включете го, щом GitHub издаде сертификата
     (до няколко часа).
3. Cloudflare → **DNS → Records**:

   | Тип   | Име   | Стойност               | Proxy |
   |-------|-------|------------------------|-------|
   | CNAME | `@`   | `cyb3r-pony.github.io` | Proxied (оранжево) |
   | CNAME | `www` | `cyb3r-pony.github.io` | Proxied |

4. В `build.py` сменете:

   ```python
   SITE_BASE = "https://spasidete.bg/"
   ```

   и пуснете `python3 build.py`. Това обновява canonical адресите, og:url и
   sitemap.xml. Качете промяната.

## 3. Resend: домейнът и ключът

1. Регистрация в [resend.com](https://resend.com). Безплатно: 3 000 писма
   месечно, 100 на ден. Всеки сигнал праща **две** писма (до дирекцията и
   копие до подателя), тоест ~50 сигнала на ден.
2. **Domains → Add Domain** → `spasidete.bg`, регион **EU (Ireland)**.
3. Resend показва три записа. Добавете ги в Cloudflare → DNS → Records,
   всички **DNS only** (сиво облаче, не оранжево):

   | Тип | Име                 | Стойност                                    |
   |-----|---------------------|---------------------------------------------|
   | TXT | `send`              | `v=spf1 include:amazonses.com ~all`         |
   | TXT | `resend._domainkey` | дългият DKIM ключ от екрана на Resend       |
   | MX  | `send`              | `feedback-smtp.eu-west-1.amazonses.com`, приоритет 10 |

   **Вземете точните стойности от Resend**, не оттук: различават се по регион.

4. Добавете и DMARC (Resend не го иска, но без него писмата отиват в спам):

   | Тип | Име      | Стойност |
   |-----|----------|----------|
   | TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:dmarc@spasidete.bg` |

   Започнете с `p=none`. След седмица, ако отчетите са чисти, минете на
   `v=DMARC1; p=quarantine; rua=mailto:dmarc@spasidete.bg; adkim=s; aspf=s`.

5. Resend → **Verify DNS Records**. Трите записа трябва да светнат зелено.
6. **API Keys → Create API Key**, права **Sending access**, домейн
   `spasidete.bg`. Копирайте ключа веднага: показва се само този път.

## 4. Пощенската кутия report@spasidete.bg

Resend праща **от** този адрес без да му трябва кутия. Кутия обаче е нужна,
защото там се връщат недоставените писма и там ще пише, ако някой отговори
на автоматичното писмо вместо на подателя.

1. Cloudflare → **Email → Email Routing** → Get started.
2. Cloudflare иска да добави MX и TXT записи. **Внимание:** това замества
   MX записите на домейна. За `spasidete.bg` няма друга поща, така че е
   безопасно; ако се появи такава по-късно, Email Routing трябва да отпадне.
3. **Destination addresses** → добавете реална кутия (например служебната ви
   в cybercrime.bg). Cloudflare праща писмо за потвърждение.
4. **Routing rules** → Custom address: `report@spasidete.bg` → препраща към
   потвърдената кутия.
5. По същия начин добавете `dmarc@spasidete.bg`, ако искате да четете
   отчетите по DMARC.

> SPF записът на Resend е за поддомейна `send`, а MX записите на Email
> Routing са за основния домейн. Не си пречат.

## 5. Turnstile

1. Cloudflare → **Turnstile → Add widget**.
   - Name: `spasidete-report`
   - Hostnames: `spasidete.bg`, `www.spasidete.bg` и `cyb3r-pony.github.io`
     (последният, докато тествате от стария адрес)
   - Widget Mode: **Managed**
2. Излизат два ключа:
   - **Site Key** (публичен, започва с `0x4AAAAAAA…`) → в `build.py`:

     ```python
     TURNSTILE_SITEKEY = "0x4AAAAAAA..."
     ```

     После `python3 build.py` и качете промяната. Скриптът на Turnstile и
     правилата в политиката за съдържание се добавят сами.
   - **Secret Key** → в стъпка 6, като тайна на Worker-а.
3. Щом сложите тайната, **махнете реда `ALLOW_NO_CAPTCHA = "true"`** от
   `wrangler.toml` и деплойнете пак. Докато го има, Worker-ът приема сигнали
   без проверка; без него и без тайна отговаря с грешка, вместо да пропуска.

## 6. Worker-ът

```sh
cd worker
npx wrangler login
npx wrangler secret put RESEND_API_KEY      # ключът от 3.6
npx wrangler secret put TURNSTILE_SECRET    # ключът от 5.2
npx wrangler deploy
```

`wrangler.toml` сочи маршрута `api.spasidete.bg/report`. Записът за `api` се
прави от `wrangler deploy` — не го добавяйте на ръка в DNS.

Проверка, че е жив:

```sh
curl -i https://api.spasidete.bg/report -X OPTIONS -H "Origin: https://spasidete.bg"
# очаква се 204 и Access-Control-Allow-Origin: https://spasidete.bg
```

## 7. Защита

**Rate limiting** (Cloudflare → Security → WAF → Rate limiting rules, безплатен план дава едно правило):

- If: `URI Path equals /report` and `Hostname equals api.spasidete.bg`
- Characteristics: IP
- Rate: **5 requests / 1 minute**
- Action: Block, 1 минута

**WAF Custom rules** (по желание, безплатни):

| Правило | Израз | Действие |
|---|---|---|
| Само нужните методи | `(http.host eq "api.spasidete.bg" and not http.request.method in {"POST" "OPTIONS"})` | Block |
| Скенери | `(http.user_agent contains "sqlmap" or http.user_agent contains "nikto" or http.user_agent contains "nuclei" or http.user_agent eq "")` | Block |

**Не слагайте Managed Challenge на `/report`.** Формулярът праща с `fetch`;
предизвикателство върху този път чупи изпращането. Проверката на посетителя
е работа на Turnstile.

**Bot Fight Mode** (Security → Bots) може да се включи за сайта, но изключете
`api.spasidete.bg` от него по същата причина.

## 8. Проба и пускане

1. В `wrangler.toml` разкоментирайте `FORCE_TO = "вашият@адрес"` и
   `npx wrangler deploy`. Всички писма отиват при вас.
2. Подайте истински сигнал през формуляра, със и без снимки. Проверете:
   - писмото пристига от `report@spasidete.bg`, не в спам;
   - таблицата е четлива и снимките са прикачени;
   - `Reply-To` сочи към подателя;
   - копието до подателя пристига.
3. Отворете писмото в [mail-tester.com](https://www.mail-tester.com): целта е
   10/10, със зелени SPF, DKIM и DMARC.
4. Махнете `FORCE_TO`, махнете `ALLOW_NO_CAPTCHA`, `npx wrangler deploy`.
5. Подайте още един сигнал до собствената си областна дирекция и се обадете
   да потвърдят, че е пристигнал четливо.

---

## Какво да кажете на отсрещната страна

Дирекциите получават писмо от нов адрес. Струва си да ги предупредите:

> От `report@spasidete.bg` ще пристигат сигнали за деца, подадени през
> формуляра на spasidete.bg. Писмото е обикновено, с таблица и понякога
> прикачени снимки. Отговор до подателя се прави с „Reply“: адресът в
> `Reply-To` е неговият. Моля, добавете `report@spasidete.bg` в белия списък
> на пощенския сървър.

## Ако нещо не работи

| Симптом | Причина |
|---|---|
| Формулярът казва „Изпращането не успя“ и отваря пощенската програма | Worker-ът не отговаря: грешен маршрут, недеплойнат, или адресът в `REPORT_ENDPOINT` не съвпада |
| Грешка `unconfigured` | Няма `TURNSTILE_SECRET` и няма `ALLOW_NO_CAPTCHA` |
| Грешка `origin` | Адресът на сайта липсва в `ALLOWED_ORIGINS` |
| Грешка `captcha` | Turnstile не мина: изтекъл токен (презареждане решава) или site key и secret key са от различни widget-и |
| Грешка `recipient` | Адресът не е в `worker/src/recipients.js`; пуснете `python3 build.py` и деплойнете Worker-а пак |
| Писмата отиват в спам | DKIM не е потвърден, няма DMARC, или `MAIL_FROM` не е на проверения домейн |
| Сайтът се върти в пренасочвания | SSL/TLS режимът в Cloudflare е „Flexible“ вместо „Full (strict)“ |
