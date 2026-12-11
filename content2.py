# -*- coding: utf-8 -*-
"""
Ново съдържание към СпасиДете.БГ / additional content for СпасиДете.БГ

Източник: „Съдържание_Spasidete.bg.docx“ (МВР) и публичните страници за контакт
на областните дирекции на МВР (mvr.bg/<област>/bg/contacts), проверени 01.10.2026 г.

Source: the Ministry of Interior content document and the published contact pages of
the regional directorates (mvr.bg/<region>/bg/contacts), checked on 1 October 2026.
"""

# ==========================================================================
#  Областни дирекции на МВР / regional directorates
#  (име_bg, име_en, slug, телефон, етикет на телефона, имейл, адрес)
# ==========================================================================

ODMVR = [
    ("Благоевград", "Blagoevgrad", "blagoevgrad", "073 867 676", "централа", "switchboard", "blagoevgrad@mvr.bg",
     "ул. „Владо Черноземски“ № 3, 2700 Благоевград"),
    ("Бургас", "Burgas", "burgas", "056 856 555", "гореща линия / ОДЧ", "hotline / duty unit", "",
     "ул. „Христо Ботев“ № 46, Бургас"),
    ("Варна", "Varna", "varna", "052 615 166", "дежурна част", "duty unit", "varna@mvr.bg",
     "ул. „Цар Калоян“ № 2, Варна"),
    ("Велико Търново", "Veliko Tarnovo", "veliko-tarnovo", "062 662 662", "централа", "switchboard", "veliko-tarnovo@mvr.bg",
     "ул. „Бачо Киро“ № 7, Велико Търново"),
    ("Видин", "Vidin", "vidin", "094 600 014", "централа", "switchboard", "vidin@mvr.bg",
     "ул. „Цар Симеон Велики“ № 87, 3700 Видин"),
    ("Враца", "Vratsa", "vratza", "092 692 318", "оперативна дежурна част", "duty unit", "odc.vratza@mvr.bg",
     "ул. „Поп Косто Буюклийски“ № 10, 3000 Враца"),
    ("Габрово", "Gabrovo", "gabrovo", "066 800 860", "централа, денонощно", "switchboard, 24/7", "gabrovo@mvr.bg",
     "ул. „Орловска“ № 50, 5300 Габрово"),
    ("Добрич", "Dobrich", "dobrich", "058 658 058", "централа", "switchboard", "dobrich@mvr.bg",
     "ул. „Максим Горки“ № 12, 9300 Добрич"),
    ("Кърджали", "Kardzhali", "kardjali", "0361 6 96 99", "централа", "switchboard", "kardjali@mvr.bg",
     "бул. „България“ № 39, 6600 Кърджали"),
    ("Кюстендил", "Kyustendil", "kustendil", "078 557 323", "дежурна част", "duty unit", "ODMVR_KN@mvr.bg",
     "ул. „Цар Освободител“ № 12, 2500 Кюстендил"),
    ("Ловеч", "Lovech", "lovech", "068 601 112", "централа", "switchboard", "lovech@mvr.bg",
     "ул. „Стефан Караджа“ № 2, 5500 Ловеч"),
    ("Монтана", "Montana", "montana", "096 396 396", "денонощна линия", "24/7 line", "montana@mvr.bg",
     "бул. „Александър Стамболийски“ № 2, 3400 Монтана"),
    ("Пазарджик", "Pazardzhik", "pazardjik", "034 434 400", "дежурен РУ Пазарджик", "duty officer", "pazardzhik@mvr.bg",
     "пл. „Съединение“ № 3, 4400 Пазарджик"),
    ("Перник", "Pernik", "pernik", "076 676 376", "оперативна дежурна част", "duty unit", "pernik@mvr.bg",
     "ул. „Самоков“ № 1, 2300 Перник"),
    ("Плевен", "Pleven", "pleven", "064 864 323", "дежурен ОДМВР", "duty officer", "pleven@mvr.bg",
     "ул. „Сан Стефано“ № 3, 5800 Плевен"),
    ("Пловдив", "Plovdiv", "plovdiv", "", "", "", "odmvr_plovdiv@mvr.bg",
     "ул. „Княз Богориди“ № 7, Пловдив"),
    ("Разград", "Razgrad", "razgrad", "084 684 200", "централа", "switchboard", "od_razgrad@mvr.bg",
     "ул. „Кирил и Методий“ № 8, 7200 Разград"),
    ("Русе", "Ruse", "ruse", "", "", "", "odmvrruse@mvr.bg",
     "бул. „Скобелев“ № 49, 7000 Русе"),
    ("Силистра", "Silistra", "silistra", "0868 86 286", "номератор", "switchboard", "silistra@mvr.bg",
     "бул. „Македония“ № 144, Силистра"),
    ("Сливен", "Sliven", "sliven", "044 644 644", "централа", "switchboard", "sliven@mvr.bg",
     "ул. „Ген. Скобелев“ № 5, 8800 Сливен"),
    ("Смолян", "Smolyan", "smolyan", "0301 35 323", "дежурен ОДМВР", "duty officer", "smolyan@mvr.bg",
     "бул. „България“ № 67, 4700 Смолян"),
    ("София-град (СДВР)", "Sofia city (SDVR)", "sdvr", "02 987 77 77", "дежурен център", "duty centre", "sdvr@mvr.bg",
     "ул. „Антим I“ № 5, 1303 София"),
    ("София-област", "Sofia region", "sofia", "02 873 99 45", "ОДЧ", "duty unit", "odmvr-sofia@mvr.bg",
     "бул. „Гео Милев“ № 71, 1574 София"),
    ("Стара Загора", "Stara Zagora", "stara-zagora", "042 602 805", "централа", "switchboard", "stara_zagora@mvr.bg",
     "ул. „Граф Игнатиев“ № 16, Стара Загора"),
    ("Търговище", "Targovishte", "targovishte", "0601 63 797", "дежурна част", "duty unit", "targovishte@mvr.bg",
     "ул. „Спиридон Грамадов“ № 36, 7700 Търговище"),
    ("Хасково", "Haskovo", "haskovo", "038 640 640", "централа", "switchboard", "haskovo@mvr.bg",
     "бул. „България“ № 85, 6300 Хасково"),
    ("Шумен", "Shumen", "shumen", "054 800 588", "дежурен ОДМВР", "duty officer", "shumen@mvr.bg",
     "ул. „Сан Стефано“ № 2, Шумен"),
    ("Ямбол", "Yambol", "yambol", "046 680 680", "централа", "switchboard", "yambol@mvr.bg",
     "ул. „Преслав“ № 40, Ямбол"),
]

# Резервен адрес, когато дирекцията не публикува обща електронна поща.
# Fallback address when a directorate publishes no general e-mail.
FALLBACK_EMAIL = "priemna@mvr.bg"

# ==========================================================================
#  Други канали за сигнал / other reporting channels
# ==========================================================================

OTHER_CHANNELS = [
    {
        "bg": "Районно управление на МВР",
        "en": "Local district police departments",
        "desc_bg": "Най-близкото районно управление приема сигнал на място и по телефон.",
        "desc_en": "The nearest district department takes a report in person and by phone.",
        "links": [("Централа на МВР, 02 982 50 00", "MVR switchboard, 02 982 50 00", "tel:029825000", True)],
    },
    {
        "bg": "Прокуратура на Република България",
        "en": "Prosecutor’s Office of the Republic of Bulgaria",
        "desc_bg": "Сигнал може да се подаде в районната прокуратура по местоживеене или по местоизвършване на деянието.",
        "desc_en": "A report can be filed with the district prosecutor’s office where you live or where the act took place.",
        "links": [
            ("Формуляр за сигнал", "Report form", "https://prb.bg/bg/signals", True),
            ("Указател на прокуратурите", "Directory of prosecutor’s offices",
             "https://prb.bg/bg/kontakti/ukazatel-na-prokuraturite", False),
        ],
    },
    {
        "bg": "Отдели „Закрила на детето“ към Агенцията за социално подпомагане",
        "en": "Child Protection Departments at the Social Assistance Agency",
        "desc_bg": "Местната социална служба оценява риска за детето и осигурява подкрепа за него и за семейството му.",
        "desc_en": "The local social service assesses the risk to the child and arranges support for the child and the family.",
        "links": [("Териториални структури на АСП", "Local offices of the Social Assistance Agency",
                   "https://asp.government.bg/bg/kontakti/teritorialni-strukturi/", True)],
    },
    {
        "bg": "Национална система 112",
        "en": "112 — national emergency number",
        "desc_bg": "При непосредствена опасност за живота или здравето на дете. Денонощно, безплатно, от всеки телефон.",
        "desc_en": "When a child’s life or health is in immediate danger. Round the clock, free, from any phone.",
        "links": [("Обади се на 112", "Call 112", "tel:112", True)],
    },
]

# ==========================================================================
#  Съвети към гражданите / advice for citizens
# ==========================================================================

CITIZENS_INTRO_BG = (
    "Всеки от нас е виждал група тийнейджъри да обграждат по-малко дете в мола или в парка, "
    "или да се блъскат агресивно в автобуса и на спирката. Често си казваме: „Това са детски игри“ "
    "или „Някой друг ще се намеси“. Понякога точно тези секунди са критични."
)
CITIZENS_INTRO_EN = (
    "Every one of us has seen a group of teenagers surround a smaller child in the mall or the park, "
    "or shove each other aggressively on the bus or at the stop. We often tell ourselves: “It’s just children playing” "
    "or “Someone else will step in.” Sometimes those very seconds are the critical ones."
)

CITIZENS_BG = [
    "<strong>Не снимай, а помогни.</strong> Вместо да извадиш телефона за Facebook, Instagram или TikTok, използвай го, за да набереш 112 или 116 111. Ако ситуацията не е физически опасна, просто застани близо до тормозеното дете, присъствието на възрастен често е достатъчно агресорите да се оттеглят.",
    "<strong>Разсей ситуацията.</strong> Намеси се с добронамерен тон. Приближи се и попитай силно: „Здравейте, нещо сериозно ли става тук? Имате ли нужда от полиция?“ Или се обърни към детето: „Здравей, ела с мен до касата за малко.“",
    "<strong>Ангажирай още хора.</strong> В градския транспорт, кажи на шофьора. В мола, на охраната. На улицата, извикай силно към другите минувачи, за да не си сам.",
    "<strong>Не се излагай на опасност.</strong> Ако ситуацията е физически опасна, не влизай в нея. Обади се на 112 и остани наблизо като свидетел.",
    "<strong>Опиши фактите, когато подаваш сигнал.</strong> Място, час, колко са участниците, как изглеждат, в каква посока са тръгнали. Всяка подробност помага.",
]
CITIZENS_EN = [
    "<strong>Don’t film — help.</strong> Instead of taking out your phone for Facebook, Instagram or TikTok, use it to dial 112 or 116 111. If the situation is not physically dangerous, simply stand close to the child being bullied — an adult’s presence is often enough for the aggressors to back off.",
    "<strong>Defuse the situation.</strong> Step in with a friendly tone. Come closer and ask clearly: “Hello, is something serious going on here? Do you need the police?” Or turn to the child: “Hi, come with me to the checkout for a moment.”",
    "<strong>Bring in other people.</strong> On public transport, tell the driver. In a mall, tell security. On the street, call out to other passers-by so that you are not alone.",
    "<strong>Do not put yourself in danger.</strong> If the situation is physically dangerous, do not enter it. Call 112 and stay nearby as a witness.",
    "<strong>Describe the facts when you report.</strong> Place, time, how many people are involved, what they look like, which way they went. Every detail helps.",
]

CITIZENS_CLOSING_BG = (
    "За едно уплашено дете ти можеш да си единственият спасителен пояс в този момент. "
    "С реакцията си помагаш не само на жертвата, но и на агресорите, така поведението им "
    "получава внимание и вероятността да го променят е голяма."
)
CITIZENS_CLOSING_EN = (
    "For a frightened child you may be the only lifeline at that moment. By reacting you help not "
    "only the victim but the aggressors too — their behaviour gets attention, and the chance that "
    "they change it is real."
)

# ==========================================================================
#  Видове случаи във формуляра / the case types in the report form
#  (id, bg, en, икона, получател: "cyber" | "region")
# ==========================================================================

CASE_TYPES = [
    ("online",     "Тормоз в интернет",      "Bullying online",            "phone",  "cyber",
     "Обиди, заплахи и унижение в социалните мрежи, чатовете и игрите; фалшиви профили; разпространение на снимки или записи.",
     "Insults, threats and humiliation on social networks, in chats and games; fake profiles; the spreading of photos or recordings."),
    ("school",     "Насилие в училище",      "Violence at school",         "school", "region",
     "Побой, системен тормоз, заплахи или изолиране в училище, в двора или по пътя до него.",
     "Assault, systematic bullying, threats or exclusion at school, in the yard or on the way there."),
    ("home",       "Насилие у дома",         "Violence at home",           "home",   "region",
     "Физическо, психическо или сексуално насилие в семейството, пренебрегване, дете, което е свидетел на домашно насилие.",
     "Physical, psychological or sexual violence in the family, neglect, a child witnessing domestic violence."),
    ("sextortion", "Изнудване и подмамване", "Extortion and grooming",     "lock",   "cyber",
     "Изнудване с интимни снимки, подмамване на дете онлайн, склоняване към срещи или към изпращане на снимки.",
     "Extortion with intimate images, online grooming, pressure to meet or to send photos."),
    ("threats",    "Заплахи и опасни групи", "Threats and dangerous groups", "warn", "region",
     "Заплахи за живота и здравето, въвличане в група, която подтиква към насилие, към самонараняване или към престъпление.",
     "Threats to life and health, drawing a child into a group that pushes towards violence, self-harm or crime."),
    ("other",      "Друго / не съм сигурен", "Other / not sure",           "chat",   "region",
     "Случаят не се вписва в предишните или не сте сигурни как да го определите. Опишете го с ваши думи.",
     "The case does not fit the ones above, or you are not sure how to describe it. Tell it in your own words."),
]

# Връзката на подателя със случая / the reporter's relation to the case
RELATIONS = [
    ("child",    "Дете или младеж съм",       "I am a child or a young person"),
    ("parent",   "Родител или близък съм",    "I am a parent or a relative"),
    ("teacher",  "Учител или специалист съм", "I am a teacher or a specialist"),
    ("witness",  "Свидетел съм",              "I am a witness"),
    ("other",    "Друга",                     "Other"),
]

# Получателят при случай в интернет / the recipient for an online case
CYBER = {
    "mail": "gdbop@mvr.bg",
    "bg": "Дирекция „Киберпрестъпност“, ГДБОП",
    "en": "Cybercrime Directorate, GDBOP",
    "tel": "02 982 83 63",
    "addr": "бул. „Цариградско шосе“ № 133А, гр. София",
}

# ==========================================================================
#  Кампании на МВР / Ministry of Interior campaigns
# ==========================================================================

CAMPAIGNS = [
    {
        "id": "dpu",
        "title_bg": "Детско полицейско управление",
        "title_en": "The Children’s Police Department",
        "lead_bg": "Превантивна образователна програма на МВР с двугодишен курс на обучение. Днес в страната работят 154 детски полицейски управления, в които се обучават 3213 деца.",
        "lead_en": "A preventive education programme of the Ministry with a two-year course. Today 154 Children’s Police Departments operate across the country, training 3,213 children.",
        "youtube": "fyiXOyATDhk",
        "body_bg": [
            "Програмата е насочена към опазване на живота, здравето, правата и имуществото на децата, към формиране на умения за безопасно поведение и към изграждане на отговорно отношение към обществото и законите. Чрез достъпни и интерактивни занимания, практически упражнения и срещи с полицейски служители децата придобиват знания за личната безопасност, за безопасността на движението по пътищата, за превенцията на престъпността и противообществените прояви, както и за правилните действия при рискови ситуации.",
            "Основен акцент е възпитаването на дисциплина, отговорност, уважение към правилата, нетърпимост към противоправните деяния и готовност за оказване на помощ. Участниците се запознават с дейността на различни полицейски структури и изграждат доверие към служителите на реда и към институциите в България.",
            "През октомври 2026 г. стартира обучението на шестата група доброволци. В откритите 154 детски полицейски управления към районните управления на ОДМВР в страната и в едното ДПУ в Специалното училище за деца с увреден слух в София, което се управлява от служители на ГДНП, обучението продължава до май 2027 г.",
        ],
        "body_en": [
            "The programme aims to protect children’s lives, health, rights and property, to build skills for safe behaviour and to form a responsible attitude towards society and the law. Through accessible, interactive sessions, practical exercises and meetings with police officers, children learn about personal safety, road safety, crime prevention and the right thing to do in risky situations.",
            "The main emphasis is on discipline, responsibility, respect for the rules, intolerance of unlawful acts and a readiness to help. Participants get to know the work of the various police structures and build trust in officers and institutions.",
            "In October 2026 the sixth group of volunteers began their training. In the 154 Children’s Police Departments attached to the regional police units across the country, and in the one at the Special School for Children with Impaired Hearing in Sofia run by National Police officers, teaching continues until May 2027.",
        ],
        "photo": "kampaniya-dpu.jpg",
        "photo_alt_bg": "Момиче с полицейска жилетка и стоп‑палка на МВР до полицейска служителка",
        "photo_alt_en": "A girl in a police vest holding a Ministry stop paddle, next to a police officer",
        "credit_bg": "Видео: „Доброволци от Детското полицейско управление във Велинград създадоха обучителен клип“, публикувано в канала znamee Pazardjik.",
        "credit_en": "Video: “Volunteers from the Children’s Police Department in Velingrad made a training clip”, published on the znamee Pazardjik channel.",
    },
    {
        "id": "nasilieto-e-bezsilie",
        "title_bg": "Насилието е безсилие",
        "title_en": "Violence is powerlessness",
        "lead_bg": "Национална програма за превенция на насилието сред подрастващите, разработена от сектор „Домашно насилие“ в ГДНП и Института по психология към МВР.",
        "lead_en": "A national programme for the prevention of violence among young people, developed by the Domestic Violence sector of the National Police and the Ministry’s Institute of Psychology.",
        "youtube": "",
        "body_bg": [
            "След утвърждаване от Министерството на вътрешните работи и Министерството на образованието и науката програмата стартира през учебната 2025/2026 г. с обучения на ученици от VIII и IX клас в пет столични училища.",
            "Целта е учениците да изградят умения да разпознават домашното насилие и оскърбителното поведение, да се справят с травматични преживявания, да преодоляват чувството за вина и да повишат самооценката си. Инициативата поставя акцент върху изграждането на чувствителност, емпатия и нетърпимост към насилието във всичките му проявления.",
            "Чрез сътрудничеството между институциите и образователната общност програмата насърчава безопасна и подкрепяща среда за децата и допринася за прекъсването на цикъла на насилие между поколенията. През учебната 2026/2027 г. тя се разширява с амбицията да обхване най‑малко 100 000 ученици в над 1000 училища в цялата страна.",
        ],
        "body_en": [
            "Approved by the Ministry of Interior and the Ministry of Education and Science, the programme started in the 2025/2026 school year with sessions for pupils in grades VIII and IX at five Sofia schools.",
            "The aim is for pupils to recognise domestic violence and abusive behaviour, to cope with traumatic experience, to let go of guilt and to build their self-esteem. The initiative stresses sensitivity, empathy and intolerance of violence in all its forms.",
            "Through cooperation between the institutions and the education community the programme fosters a safe, supportive environment for children and helps break the cycle of violence between generations. In the 2026/2027 school year it expands with the ambition of reaching at least 100,000 pupils in over 1,000 schools nationwide.",
        ],
        "photo": "kampaniya-presconf.jpg",
        "photo_alt_bg": "Представяне на кампанията пред медиите",
        "photo_alt_en": "The campaign being presented to the media",
    },
    {
        "id": "nikoga-poveche",
        "title_bg": "Никога повече насилие у дома",
        "title_en": "Never again violence at home",
        "lead_bg": "Национална кампания на МВР и УНИЦЕФ за повишаване на обществената осведоменост за формите на домашно насилие и за утвърждаване на нулевата толерантност към него.",
        "lead_en": "A national campaign of the Ministry of Interior and UNICEF, raising public awareness of the forms of domestic violence and asserting zero tolerance towards it.",
        "youtube": "",
        "body_bg": [
            "Кампанията се провежда от 25 ноември, Международния ден за елиминиране на насилието срещу жени, до 10 декември, Деня на човешките права, и обединява усилията на институции и неправителствени организации в подкрепа на пострадалите.",
            "Основен акцент е информирането за възможностите за защита, за безплатната правна и психологическа помощ, за социалната подкрепа и настаняването в кризисни центрове, както и за услугите по модела „Зона ЗаКрила“, които осигуряват комплексна подкрепа на деца, преживели насилие, и на техните семейства.",
            "Посланието на кампанията е ясно: домашното насилие не е личен, а обществен проблем, от него има изход и всеки пострадал има право на защита, подкрепа и достоен живот без страх.",
        ],
        "body_en": [
            "The campaign runs from 25 November, the International Day for the Elimination of Violence against Women, to 10 December, Human Rights Day, bringing together institutions and non-governmental organisations in support of those affected.",
            "Its main emphasis is on the available protection, on free legal and psychological help, on social support and placement in crisis centres, and on the “Protection Zone” services, which give comprehensive support to children who have experienced violence and to their families.",
            "The message is plain: domestic violence is not a private matter but a public one, there is a way out of it, and everyone affected has a right to protection, support and a life without fear.",
        ],
        "photo": "kampaniya-nikoga-poveche.jpg",
        "photo_alt_bg": "Плакат на кампанията „Никога повече насилие у дома“",
        "photo_alt_en": "Poster of the “Never again violence at home” campaign",
    },
    {
        "id": "predpazvane",
        "title_bg": "Предпазване на младите хора от престъпления",
        "title_en": "Protecting young people from crime",
        "lead_bg": "Национална превантивна програма, която се провежда всяка учебна година в цялата страна и е насочена към учениците от XII клас, на които предстои преход към самостоятелен живот.",
        "lead_en": "A national prevention programme run every school year across the country, aimed at pupils in grade XII who are about to move into independent life.",
        "youtube": "",
        "body_bg": [
            "Чрез тематични обучения и срещи със специалисти програмата повишава информираността на младежите за основните рискове, свързани с престъпността, и изгражда умения за разпознаване и предотвратяване на опасни ситуации.",
            "Разглеждат се пет теми: превенция на трафика на хора, употребата на наркотични вещества, престъпленията против собствеността, личната безопасност и престъпленията и виктимизацията в онлайн пространството.",
            "В провеждането ѝ участват служители на МВР, на Главна дирекция „Борба с организираната престъпност“, местните комисии за борба с трафика на хора и превантивно‑информационните центрове по проблемите на наркоманиите.",
        ],
        "body_en": [
            "Through themed sessions and meetings with specialists, the programme raises young people’s awareness of the main risks of crime and builds the skills to recognise and avoid dangerous situations.",
            "Five themes are covered: the prevention of human trafficking, drug use, crimes against property, personal safety, and crime and victimisation online.",
            "It is delivered by officers of the Ministry of Interior and of the Directorate General for Combating Organised Crime, together with the local anti-trafficking commissions and the drug prevention and information centres.",
        ],
        "photo": "kampaniya-predpazvane.jpg",
        "photo_alt_bg": "Занятие с ученици в класна стая, водено от специалист",
        "photo_alt_en": "A specialist running a session with pupils in a classroom",
    },
    {
        "id": "kod-otgovorni",
        "title_bg": "Код: Отговорни заедно",
        "title_en": "Code: Responsible together",
        "lead_bg": "Превантивна кампания на Главна дирекция „Национална полиция“ в партньорство със Съюза на пивоварите в България за здравословен и активен начин на живот сред младите хора.",
        "lead_en": "A prevention campaign of the Directorate General National Police together with the Brewers’ Union of Bulgaria, promoting a healthy, active way of life among young people.",
        "youtube": "",
        "body_bg": [
            "Чрез спортни състезания в различни градове на страната инициативата ангажира свободното време на младежите с полезни дейности и популяризира спорта като алтернатива на рисковото поведение и употребата на алкохол.",
            "Паралелно със спортните прояви се провежда конкурс за авторска фотография или рисунка. Идеята му е да покаже на децата, че свободното време може да бъде запълнено със смисъл и творчество, да насърчи младите хора да изразят себе си и своя поглед към света и да открият красотата в заобикалящата ги среда.",
        ],
        "body_en": [
            "Through sports contests in towns across the country the initiative fills young people’s free time with worthwhile activity and promotes sport as an alternative to risky behaviour and alcohol.",
            "Alongside the sport runs a competition for original photography or drawing. Its idea is to show children that free time can be filled with meaning and creativity, to encourage young people to express themselves and their view of the world, and to find the beauty around them.",
        ],
        "photo": "kampaniya-kod-otgovorni.jpg",
        "photo_alt_bg": "Деца вдигат заедно отличие след спортно състезание",
        "photo_alt_en": "Children lifting an award together after a sports contest",
    },
    {
        "id": "prevenciya-narkotici",
        "title_bg": "Превенция на употребата на наркотични вещества",
        "title_en": "Preventing drug use",
        "lead_bg": "Национална превантивна кампания на сектор „Контингент и превенция“ в ГДНП. Първият ѝ етап е насочен към родителите на подрастващите.",
        "lead_en": "A national prevention campaign of the National Police’s Prevention sector. Its first stage is addressed to the parents of adolescents.",
        "youtube": "",
        "body_bg": [
            "Когато родителят разговаря с детето си, когато го изслушва, когато знае какво се случва в живота му, рискът то да попадне в опасна среда е много по‑малък. Затова целта на този етап е да накара родителите да се замислят колко добре познават света на своето дете: какво го тревожи, какво го радва и с кого прекарва свободното си време.",
            "Понякога един обикновен въпрос като „Как мина денят ти?“ или „Искаш ли да поговорим?“ може да бъде началото на разговор, който ще предпази детето от сериозни грешки.",
            "Разработените информационни материали съдържат съвети от специалисти: какви са първите предупредителни признаци, как да разговаряте с детето си по тази трудна тема и как можете да го предпазите.",
        ],
        "body_en": [
            "When a parent talks with their child, listens to them and knows what is going on in their life, the risk of the child ending up in a dangerous environment is far lower. The stage therefore asks parents to consider how well they know their child’s world: what worries them, what makes them happy and whom they spend their free time with.",
            "Sometimes an ordinary question such as “How was your day?” or “Shall we talk?” is the beginning of a conversation that keeps a child from serious mistakes.",
            "The information materials carry advice from specialists: the first warning signs, how to talk with your child about this difficult subject, and how you can protect them.",
        ],
        "photo": "kampaniya-narkotici.jpg",
        "photo_alt_bg": "Илюстрация на кампанията: две пътеки пред младеж, едната мрачна, другата светла",
        "photo_alt_en": "Campaign illustration: a young person before two paths, one dark, one bright",
    },
    {
        "id": "malkite-golemi-geroi",
        "title_bg": "Малките големи герои",
        "title_en": "Little big heroes",
        "lead_bg": "Инициатива на МВР, която популяризира и поощрява проявите на гражданска доблест, смелост и отговорност сред децата и младежите.",
        "lead_en": "A Ministry of Interior initiative that recognises and encourages civic courage, bravery and responsibility among children and young people.",
        "youtube": "",
        "body_bg": [
            "Кампанията поставя във фокуса на общественото внимание младите хора, чиито действия са допринесли за предотвратяване или разкриване на престъпления, за оказване на помощ при бедствия или за справяне с други критични ситуации.",
            "Чрез публично признание и изразена благодарност инициативата насърчава добрия пример, солидарността и активната гражданска позиция. Посланието ѝ е, че героизмът няма възраст и че дори най‑малкият добър жест може да има голямо значение за обществото.",
        ],
        "body_en": [
            "The campaign puts in the public eye young people whose actions have helped prevent or solve crimes, helped during disasters or resolved other critical situations.",
            "Through public recognition and thanks, the initiative encourages the good example, solidarity and active citizenship. Its message is that heroism has no age, and that even the smallest good deed can matter greatly to society.",
        ],
        "photo": "kampaniya-malkite-geroi.jpg",
        "photo_alt_bg": "Служител на МВР раздава материали на деца пред училище",
        "photo_alt_en": "A Ministry officer handing out materials to children outside a school",
    },
]

# Галерия на кампаниите / campaign gallery
CAMPAIGN_GALLERY = [
    ("dpu-risunka.jpg", "Детска рисунка за Детското полицейско управление", "A child’s drawing of the Children’s Police Department"),
    ("bezopasnost-velosipedi.jpg", "Обучение по безопасно движение с велосипеди и тротинетки", "A session on safe cycling and scooter riding"),
    ("dobriyat-primer-pozharna.jpg", "Младеж на занятие с екип на Пожарна безопасност", "A young man at a session with a fire-safety team"),
    ("sabitie-bezopasnost.jpg", "Открито занятие по безопасност с участието на полицията", "An open-air safety session with the police"),
]

# ==========================================================================
#  Информация за платформата / about the platform
# ==========================================================================

# Видео на платформата / the platform video
PLATFORM_VIDEO = {
    "youtube": "G5PGVCCfQy8",
    "title_bg": "Кампания на МВР „Спаси Дете“",
    "title_en": "The Ministry of Interior’s “Save a child” campaign",
    "credit_bg": "Видео: канал ГДБОП-МВР в YouTube.",
    "credit_en": "Video: the GDBOP-MVR channel on YouTube.",
    "poster": "hero",
    "poster_alt_bg": "Полицейска служителка и дете със знак на МВР",
    "poster_alt_en": "A policewoman and a child holding a Ministry of Interior sign",
}

PLATFORM_BG = [
    "„Спаси дете“ е информационна платформа, насочена към превенция и противодействие на престъпления, свързани с насилие и агресия от и към деца.",
    "Сайтът има за цел да предостави полезна и достъпна информация за деца, родители и учители за разпознаването на рискови ситуации, както и възможност за лесно и бързо подаване на сигнали за престъпления срещу или от деца, която да достигне бързо и адекватно до съответната областна дирекция на МВР и до компетентните институции на всички нива в страната.",
]
PLATFORM_EN = [
    "“Save a child” is an information platform for preventing and countering crimes involving violence and aggression by and against children.",
    "The site sets out to give children, parents and teachers useful and accessible information for recognising situations of risk, together with a straightforward and fast way of reporting crimes against or by children, so that the report reaches the relevant regional directorate of the Ministry of Interior and the competent institutions at every level in the country quickly and appropriately.",
]
