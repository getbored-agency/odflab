/* =========================================================
   Copy for inner pages (EN / UA / RU)
   ========================================================= */
import type { L } from './content';

const t = (en: string, uk: string, ru: string): L => ({ en, uk, ru });

export const crumbs = {
  home: t('Home', 'Головна', 'Главная'),
  catalog: t('Catalog', 'Каталог', 'Каталог'),
  collections: t('Collections', 'Колекції', 'Коллекции'),
  services: t('Services', 'Послуги', 'Услуги'),
  production: t('Production', 'Виробництво', 'Производство'),
  cases: t('Cases', 'Кейси', 'Кейсы'),
  blog: t('Blog', 'Блог', 'Блог'),
};

export const common = {
  search: t('Search', 'Пошук', 'Поиск'),
  searchPlaceholder: t('Search by name or fabric', 'Пошук за назвою або тканиною', 'Поиск по названию или ткани'),
  category: t('Category', 'Категорія', 'Категория'),
  type: t('Type', 'Тип', 'Тип'),
  sortBy: t('Sort by', 'Сортування', 'Сортировка'),
  sortPopular: t('Popular', 'Популярні', 'Популярные'),
  sortName: t('Name', 'Назва', 'Название'),
  sortWeight: t('Weight', 'Щільність', 'Плотность'),
  all: t('All', 'Усі', 'Все'),
  nothing: t('Nothing found — try another word or write to us.', 'Нічого не знайдено — спробуйте інше слово або напишіть нам.', 'Ничего не найдено — попробуйте другое слово или напишите нам.'),
  showing: t('Showing', 'Показано', 'Показано'),
  of: t('of', 'з', 'из'),
  loadMore: t('Load more', 'Показати ще', 'Показать ещё'),
  view: t('View', 'Вигляд', 'Вид'),
  oneColumn: t('One column', 'Одна колонка', 'Одна колонка'),
  twoColumns: t('Two columns', 'Дві колонки', 'Две колонки'),
  discussTelegram: t('Discuss in Telegram', 'Обговорити в Telegram', 'Обсудить в Telegram'),
  items: t('items', 'позицій', 'позиций'),
  share: t('Share', 'Поділитись', 'Поделиться'),
  copyLink: t('Copy link', 'Копіювати посилання', 'Копировать ссылку'),
  copied: t('Copied', 'Скопійовано', 'Скопировано'),
  readArticle: t('Read article', 'Читати статтю', 'Читать статью'),
  related: t('(related)', '(схожі)', '(похожие)'),
  youMayLike: t('You may also like', 'Вам також сподобається', 'Вам также понравится'),
};

export const catalogPage = {
  title: t('Catalog', 'Каталог', 'Каталог'),
  description: t(
    'Everything we produce — from basics to custom pieces. Pick a category or tell us what you have in mind.',
    'Усе, що ми виробляємо — від базових речей до кастомних. Оберіть категорію або розкажіть, що задумали.',
    'Всё, что мы производим — от базовых вещей до кастомных. Выберите категорию или расскажите, что задумали.',
  ),
  groups: {
    apparel: t('Apparel', 'Одяг', 'Одежда'),
    headwear: t('Headwear', 'Головні убори', 'Головные уборы'),
    bags: t('Bags', 'Сумки', 'Сумки'),
    accessories: t('Accessories', 'Аксесуари', 'Аксессуары'),
    packaging: t('Packaging', 'Пакування', 'Упаковка'),
  },
};

export const categoryText: Record<string, L> = {
  't-shirts': t('Boxy, regular and long-sleeve tees from 160 to 280 gsm. Any colour, print or embroidery.', 'Бокси, класичні й лонгсліви від 160 до 280 г/м². Будь-який колір, принт чи вишивка.', 'Бокси, классические и лонгсливы от 160 до 280 г/м². Любой цвет, принт или вышивка.'),
  hoodies: t('Heavyweight and midweight hoodies in regular and oversized fits. Any colour, print or embroidery.', 'Важкі й середні худі в класичній та оверсайз посадці. Будь-який колір, принт чи вишивка.', 'Тяжёлые и средние худи в классической и оверсайз посадке. Любой цвет, принт или вышивка.'),
  sweatshirts: t('Crewnecks and half-zips on brushed fleece — the quiet base for a logo.', 'Світшоти й халф-зипи на начосі — спокійна база для логотипу.', 'Свитшоты и халф-зипы на начёсе — спокойная база для логотипа.'),
  outerwear: t('Jackets, overshirts and workwear that look like a brand.', 'Куртки, овершорти й воркволл, що виглядають як бренд.', 'Куртки, овершоты и воркволл, которые выглядят как бренд.'),
  headwear: t('Caps, beanies and bucket hats with embroidery or woven labels.', 'Кепки, шапки й панами з вишивкою або жаккардовими бірками.', 'Кепки, шапки и панамы с вышивкой или жаккардовыми бирками.'),
  bags: t('Totes, shoppers and pouches in canvas and recycled fabrics.', 'Шопери, сумки й косметички з канвасу та перероблених тканин.', 'Шоперы, сумки и косметички из канваса и переработанных тканей.'),
  accessories: t('Socks, pins, lanyards, keychains and patches.', 'Шкарпетки, значки, ланʼярди, брелоки й нашивки.', 'Носки, значки, ланъярды, брелоки и нашивки.'),
  packaging: t('Boxes, tissue, stickers and tape in your style.', 'Коробки, папір, наліпки й стрічка у вашому стилі.', 'Коробки, бумага, наклейки и лента в вашем стиле.'),
};

export const categoryTypes: Record<string, L[]> = {
  hoodies: [t('Oversized', 'Оверсайз', 'Оверсайз'), t('Regular', 'Класичні', 'Классические'), t('Zip', 'На блискавці', 'На молнии'), t('Heavyweight', 'Важкі', 'Тяжёлые')],
};

export const productPage = {
  stockColours: t('Stock colours', 'Кольори в наявності', 'Цвета в наличии'),
  colourNote: t('Navy, grey, olive, cream and cobalt.\nAny Pantone colour from 100 pcs.', 'Темно-синій, сірий, оливковий, кремовий і кобальт.\nБудь-який колір Pantone від 100 шт.', 'Тёмно-синий, серый, оливковый, кремовый и кобальт.\nЛюбой цвет Pantone от 100 шт.'),
  sizes: t('Sizes', 'Розміри', 'Размеры'),
  sizesValue: t('XS – 3XL, unisex oversized fit', 'XS – 3XL, унісекс, оверсайз', 'XS – 3XL, унисекс, оверсайз'),
  sizeLink: t('See size chart ↓', 'Розмірна сітка ↓', 'Размерная сетка ↓'),
  description: t(
    'Brushed-back fleece with a double-layer hood and ribbed cuffs. A base we customise with print, embroidery and woven labels.',
    'Футер з начосом, двошаровий капюшон і манжети з рібани. База, яку ми кастомізуємо принтом, вишивкою й жаккардовими бірками.',
    'Футер с начёсом, двухслойный капюшон и манжеты из рибаны. База, которую мы кастомизируем принтом, вышивкой и жаккардовыми бирками.',
  ),
  note: t('No checkout — we agree on quantity, branding and price with you.', 'Без кошика — кількість, брендування й ціну узгоджуємо з вами.', 'Без корзины — количество, брендирование и цену согласовываем с вами.'),
  details: [
    [t('Fabric', 'Тканина', 'Ткань'), t('80% cotton, 20% polyester, 480 gsm', '80% бавовна, 20% поліестер, 480 г/м²', '80% хлопок, 20% полиэстер, 480 г/м²')],
    [t('Customisation', 'Кастомізація', 'Кастомизация'), t('Screen print, embroidery, DTF, woven label', 'Шовкографія, вишивка, DTF, жаккардова бірка', 'Шелкография, вышивка, DTF, жаккардовая бирка')],
    [t('Lead time', 'Терміни', 'Сроки'), t('From 3 weeks', 'Від 3 тижнів', 'От 3 недель')],
    [t('Made in', 'Виготовлено', 'Сделано'), t('Odesa, Ukraine', 'Одеса, Україна', 'Одесса, Украина')],
  ] as [L, L][],
  captions: [
    t('Shown in navy', 'Колір: темно-синій', 'Цвет: тёмно-синий'),
    t('Grey melange · same model', 'Сірий меланж · та сама модель', 'Серый меланж · та же модель'),
    t('Neck rib & woven label', 'Рібана горловини й бірка', 'Рибана горловины и бирка'),
    t('Sewn in our Odesa workshop', 'Пошито в нашому цеху в Одесі', 'Сшито в нашем цеху в Одессе'),
  ],
  size: {
    label: t('(size chart)', '(розмірна сітка)', '(размерная сетка)'),
    title: t('Size chart', 'Розмірна сітка', 'Размерная сетка'),
    head: [t('Size', 'Розмір', 'Размер'), t('A · Chest width', 'A · Ширина грудей', 'A · Ширина груди'), t('B · Body length', 'B · Довжина виробу', 'B · Длина изделия'), t('C · Sleeve length', 'C · Довжина рукава', 'C · Длина рукава')],
    rows: [['XS', 58, 68, 60], ['S', 61, 70, 61], ['M', 64, 72, 62], ['L', 67, 74, 63], ['XL', 70, 76, 64], ['XXL', 73, 78, 65], ['3XL', 76, 80, 66]] as [string, number, number, number][],
    cm: t('cm', 'см', 'см'),
    note: t(
      'Measured flat, ±1 cm. Oversized cut: take your usual size, or one down for a closer fit. Custom grading from 300 pcs.',
      'Заміри в розкладеному вигляді, ±1 см. Оверсайз: беріть свій звичайний розмір або на один менший для щільнішої посадки. Власна градація від 300 шт.',
      'Замеры в разложенном виде, ±1 см. Оверсайз: берите свой обычный размер или на один меньше для более плотной посадки. Своя градация от 300 шт.',
    ),
  },
  fabric: {
    label: t('(fabric)', '(тканина)', '(ткань)'),
    title: t('Fabric up close', 'Тканина зблизька', 'Ткань вблизи'),
    cards: [
      [t('Outer face', 'Лицьова сторона', 'Лицевая сторона'), t('Smooth loopback jersey', 'Гладкий футер-петля', 'Гладкий футер-петля'), '/images/fabric-outer.webp'],
      [t('Inside', 'Виворіт', 'Изнанка'), t('Brushed fleece, soft and warm', 'Начос, мʼякий і теплий', 'Начёс, мягкий и тёплый'), '/images/fabric-inner.webp'],
    ] as [L, L, string][],
    specs: [
      [t('Composition', 'Склад', 'Состав'), t('80% cotton, 20% polyester', '80% бавовна, 20% поліестер', '80% хлопок, 20% полиэстер')],
      [t('Weight', 'Щільність', 'Плотность'), t('480 gsm, heavyweight', '480 г/м², важкий', '480 г/м², тяжёлый')],
      [t('Knit', 'Переплетення', 'Переплетение'), t('Loopback outside, brushed inside', 'Петля зовні, начос всередині', 'Петля снаружи, начёс внутри')],
      [t('Finish', 'Обробка', 'Обработка'), t('Enzyme washed, pre-shrunk', 'Ензимне прання, декатировано', 'Энзимная стирка, декатировано')],
      [t('Shrinkage', 'Усадка', 'Усадка'), t('Under 3% after the first wash', 'До 3% після першого прання', 'До 3% после первой стирки')],
      [t('Care', 'Догляд', 'Уход'), t('30 °C, inside out, no tumble dry', '30 °C, навиворіт, без сушильної машини', '30 °C, наизнанку, без сушильной машины')],
    ] as [L, L][],
  },
  colours: {
    label: t('(colours)', '(кольори)', '(цвета)'),
    title: t('Colours', 'Кольори', 'Цвета'),
    text: t(
      'Why is one photo grey? The gallery mixes stock colours so you can see how the same 480 gsm base takes light and dark dyes. Fit, weight and finish are identical in every colour.',
      'Чому одне фото сіре? У галереї різні кольори з наявності, щоб було видно, як та сама база 480 г/м² виглядає у світлих і темних барвниках. Посадка, щільність і обробка однакові в усіх кольорах.',
      'Почему одно фото серое? В галерее разные цвета из наличия, чтобы было видно, как та же база 480 г/м² выглядит в светлых и тёмных красителях. Посадка, плотность и обработка одинаковы во всех цветах.',
    ),
    stock: t('Stock · from 30 pcs', 'В наявності · від 30 шт', 'В наличии · от 30 шт'),
    items: [
      [t('Navy', 'Темно-синій', 'Тёмно-синий'), '/images/p-navy.webp'],
      [t('Grey melange', 'Сірий меланж', 'Серый меланж'), '/images/p-grey.webp'],
      [t('Olive', 'Оливковий', 'Оливковый'), '/images/p-olive.webp'],
      [t('Cream', 'Кремовий', 'Кремовый'), '/images/p-cream.webp'],
      [t('Cobalt', 'Кобальт', 'Кобальт'), '/images/p-cobalt.webp'],
    ] as [L, string][],
    customTitle: t('Need another\ncolour?', 'Потрібен інший\nколір?', 'Нужен другой\nцвет?'),
    customText: t('Send us a Pantone code and we will dye this model to match.', 'Надішліть код Pantone — пофарбуємо цю модель у ваш колір.', 'Пришлите код Pantone — покрасим эту модель в ваш цвет.'),
    customCta: t('Ask in Telegram', 'Запитати в Telegram', 'Спросить в Telegram'),
    customName: t('Custom colour', 'Свій колір', 'Свой цвет'),
    customMeta: t('Dyed to Pantone · from 100 pcs', 'Фарбування за Pantone · від 100 шт', 'Покраска по Pantone · от 100 шт'),
  },
  cases: { label: t('(cases)', '(кейси)', '(кейсы)'), title: t('Made with this model', 'Зроблено з цієї моделі', 'Сделано из этой модели') },
  similar: { label: t('(similar)', '(схожі)', '(похожие)'), title: t('Similar models', 'Схожі моделі', 'Похожие модели') },
};

export const collectionsPage = {
  title: t('Collections', 'Колекції', 'Коллекции'),
  description: t(
    'Ready-made ideas for typical occasions. Take one as is or use it as a starting point for your own drop.',
    'Готові ідеї для типових приводів. Беріть як є або як основу для власного дропу.',
    'Готовые идеи для типичных поводов. Берите как есть или как основу для своего дропа.',
  ),
};

export const collectionPage = {
  meta: t('from 30 sets · 3–4 weeks', 'від 30 наборів · 3–4 тижні', 'от 30 наборов · 3–4 недели'),
  cta: t('Order this set in Telegram', 'Замовити набір у Telegram', 'Заказать набор в Telegram'),
  productsLabel: t('(in this collection)', '(у колекції)', '(в коллекции)'),
  productsTitle: t('Pieces, one mood', 'Речі, один настрій', 'Вещи, одно настроение'),
  ideasLabel: t('(ideas & cases)', '(ідеї та кейси)', '(идеи и кейсы)'),
  ideasTitle: t('How others used it', 'Як це використали інші', 'Как это использовали другие'),
};

export const servicesPage = {
  title: t('Services', 'Послуги', 'Услуги'),
  description: t(
    'Design, production and delivery support — one team from the first sketch to the box at your door.',
    'Дизайн, виробництво й допомога з доставкою — одна команда від першого ескізу до коробки біля дверей.',
    'Дизайн, производство и помощь с доставкой — одна команда от первого эскиза до коробки у двери.',
  ),
  express: {
    label: t('(04) express', '(04) експрес', '(04) экспресс'),
    title: t('Need it fast?\n10–14 days.', 'Потрібно швидко?\n10–14 днів.', 'Нужно быстро?\n10–14 дней.'),
    note: t(
      'Express works for ready-made bases with print or embroidery. Custom patterns take longer — we’ll tell you honestly.',
      'Експрес працює для готових баз із принтом або вишивкою. Власні лекала потребують більше часу — скажемо чесно.',
      'Экспресс работает для готовых баз с принтом или вышивкой. Свои лекала требуют больше времени — скажем честно.',
    ),
    steps: [
      [t('Day 1', 'День 1', 'День 1'), t('Brief & quote', 'Бриф і кошторис', 'Бриф и смета'), t('Send the idea, quantity and deadline — we answer the same day.', 'Надішліть ідею, кількість і дедлайн — відповімо того ж дня.', 'Пришлите идею, количество и дедлайн — ответим в тот же день.')],
      [t('Day 3', 'День 3', 'День 3'), t('Sample approved', 'Зразок погоджено', 'Образец утверждён'), t('A physical sample or a photo proof before the batch starts.', 'Фізичний зразок або фотопруф до запуску тиражу.', 'Физический образец или фотопруф до запуска тиража.')],
      [t('Day 10–14', 'День 10–14', 'День 10–14'), t('Delivered', 'Доставлено', 'Доставлено'), t('Printed, checked, packed and handed to the carrier.', 'Надруковано, перевірено, запаковано й передано перевізнику.', 'Напечатано, проверено, упаковано и передано перевозчику.')],
    ] as [L, L, L][],
    cta: t('Ask about timing in Telegram', 'Запитати про терміни в Telegram', 'Спросить о сроках в Telegram'),
  },
  equipment: {
    label: t('(05) equipment', '(05) обладнання', '(05) оборудование'),
    title: t('What your merch\ngoes through', 'Через що проходить\nваш мерч', 'Через что проходит\nваш мерч'),
    text: t(
      'Our own workshop in Odesa and partner factories: the machines and hands behind every order.',
      'Власний цех в Одесі й партнерські фабрики: машини й руки за кожним замовленням.',
      'Собственный цех в Одессе и партнёрские фабрики: машины и руки за каждым заказом.',
    ),
    items: [
      ['SCREEN PRESS', '/images/eq-press.webp', t('Screen printing', 'Шовкографія', 'Шелкография'), t('From 50 pcs', 'Від 50 шт', 'От 50 шт'), t('Manual carousel press for bright, durable prints that survive hundreds of washes.', 'Ручний карусельний прес для яскравих стійких принтів, що витримують сотні прань.', 'Ручной карусельный пресс для ярких стойких принтов, выдерживающих сотни стирок.')],
      ['EMBROIDERY UNIT', '/images/eq-embro.webp', t('Embroidery', 'Вишивка', 'Вышивка'), t('Up to 15 colours', 'До 15 кольорів', 'До 15 цветов'), t('Multi-needle machine for logos, patches and lettering on any garment.', 'Багатоголкова машина для логотипів, нашивок і написів на будь-якому виробі.', 'Многоигольная машина для логотипов, нашивок и надписей на любом изделии.')],
      ['LOCKSTITCH MACHINE', '/images/eq-sewing.webp', t('Sewing', 'Пошив', 'Пошив'), t('Samples & full runs', 'Зразки й тиражі', 'Образцы и тиражи'), t('Lockstitch and overlock lines, from the first sample to a full batch.', 'Прямострочні й оверлочні лінії — від першого зразка до тиражу.', 'Прямострочные и оверлочные линии — от первого образца до тиража.')],
      ['HEAT PRESS', '/images/eq-heat.webp', t('Heat transfer', 'Термоперенесення', 'Термоперенос'), t('From 1 pc', 'Від 1 шт', 'От 1 шт'), t('Heat press for DTF transfers, labels and small personalised runs.', 'Термопрес для DTF, бірок і малих персоналізованих тиражів.', 'Термопресс для DTF, бирок и малых персонализированных тиражей.')],
      ['DTF PRINTER', '/images/eq-dtf.webp', t('DTF printing', 'DTF-друк', 'DTF-печать'), t('Full colour', 'Повний колір', 'Полный цвет'), t('Photo-level prints and gradients on any fabric, starting from one piece.', 'Фотоякісні принти й градієнти на будь-якій тканині, від однієї речі.', 'Фотокачественные принты и градиенты на любой ткани, от одной вещи.')],
      ['FABRIC LAYERS', '/images/eq-fabric.webp', t('Fabrics & trims', 'Тканини й фурнітура', 'Ткани и фурнитура'), t('Tested mills', 'Перевірені фабрики', 'Проверенные фабрики'), t('Fleece, jersey and twill we know by touch, threads matched to Pantone.', 'Футер, кулір і твіл, які знаємо на дотик, нитки під Pantone.', 'Футер, кулирка и твил, которые знаем на ощупь, нитки под Pantone.')],
      ['LABELS & TAGS', '/images/eq-labels.webp', t('Labels & tags', 'Бірки й теги', 'Бирки и теги'), t('Woven & printed', 'Жаккард і друк', 'Жаккард и печать'), t('Neck labels, care labels and hang tags made in your brand style.', 'Бірки на горловину, складники й навісні теги у стилі вашого бренду.', 'Бирки на горловину, составники и навесные теги в стиле вашего бренда.')],
      ['SHIPPING BOX', '/images/eq-box.webp', t('Packing & delivery', 'Пакування й доставка', 'Упаковка и доставка'), t('Worldwide', 'По всьому світу', 'По всему миру'), t('Every piece checked, folded and packed, then handed to the carrier.', 'Кожну річ перевіряємо, складаємо й пакуємо, потім передаємо перевізнику.', 'Каждую вещь проверяем, складываем и упаковываем, затем передаём перевозчику.')],
    ] as [string, string, L, L, L][],
  },
};

export const printPage = {
  title: t('Print', 'Друк', 'Печать'),
  subtitle: t(
    'Screen print, DTF, sublimation and more — which method fits depends on run size, fabric and artwork.',
    'Шовкографія, DTF, сублімація та інше — метод залежить від тиражу, тканини й макета.',
    'Шелкография, DTF, сублимация и другое — метод зависит от тиража, ткани и макета.',
  ),
  types: {
    label: t('(types of print)', '(види друку)', '(виды печати)'),
    title: t('Methods we use', 'Методи, які ми використовуємо', 'Методы, которые мы используем'),
    items: [
      [t('Screen print', 'Шовкографія', 'Шелкография'), t('from 50 pcs', 'від 50 шт', 'от 50 шт'), '/images/photo-print.webp', t('Bold flat colours, best price on larger runs, very durable.', 'Соковиті плашкові кольори, найкраща ціна на великих тиражах, дуже стійкий.', 'Сочные плашечные цвета, лучшая цена на больших тиражах, очень стойкая.')],
      [t('DTF', 'DTF', 'DTF'), t('from 1 pc', 'від 1 шт', 'от 1 шт'), '/images/photo-stack.webp', t('Full-colour artwork, small runs, works on most fabrics.', 'Повноколірні макети, малі тиражі, підходить для більшості тканин.', 'Полноцветные макеты, малые тиражи, подходит для большинства тканей.')],
      [t('Puff & specialty inks', 'Пуф і спецфарби', 'Пуф и спецкраски'), t('from 50 pcs', 'від 50 шт', 'от 50 шт'), '/images/photo-label.webp', t('3D, reflective, glow and textured effects.', '3D, світловідбивні, сяйні й фактурні ефекти.', '3D, светоотражающие, светящиеся и фактурные эффекты.')],
      [t('Embroidery print mix', 'Друк + вишивка', 'Печать + вышивка'), t('from 30 pcs', 'від 30 шт', 'от 30 шт'), '/images/photo-portrait.webp', t('Combine print with embroidery for a premium look.', 'Поєднуємо друк із вишивкою для преміального вигляду.', 'Сочетаем печать с вышивкой для премиального вида.')],
      [t('Sublimation', 'Сублімація', 'Сублимация'), t('from 10 pcs', 'від 10 шт', 'от 10 шт'), '/images/photo-accs.webp', t('All-over prints on light polyester items.', 'Суцільні принти на світлих поліестерових виробах.', 'Сплошные принты на светлых полиэстеровых изделиях.')],
      [t('Packaging print', 'Друк на пакуванні', 'Печать на упаковке'), t('from 100 pcs', 'від 100 шт', 'от 100 шт'), '/images/photo-gift.webp', t('Boxes, stickers, tissue and tape in your style.', 'Коробки, стікери, тішью й скотч у вашому стилі.', 'Коробки, стикеры, тишью и скотч в вашем стиле.')],
    ] as [L, L, string, L][],
  },
  choose: {
    label: t('(how to choose)', '(як обрати)', '(как выбрать)'),
    title: t('What decides the method', 'Від чого залежить метод', 'От чего зависит метод'),
    rows: [
      [t('Run size', 'Тираж', 'Тираж'), t('Small runs → DTF; 50+ pieces → screen print', 'Малі тиражі → DTF; від 50 шт → шовкографія', 'Малые тиражи → DTF; от 50 шт → шелкография'), t('The bigger the run, the cheaper screen print gets per piece', 'Що більший тираж, то дешевша шовкографія за штуку', 'Чем больше тираж, тем дешевле шелкография за штуку')],
      [t('Number of colours', 'Кількість кольорів', 'Количество цветов'), t('Few flat colours → screen print', 'Кілька плашкових кольорів → шовкографія', 'Несколько плашечных цветов → шелкография'), t('Photos and gradients → DTF or sublimation', 'Фото й градієнти → DTF або сублімація', 'Фото и градиенты → DTF или сублимация')],
      [t('Fabric', 'Тканина', 'Ткань'), t('Cotton → any method', 'Бавовна → будь-який метод', 'Хлопок → любой метод'), t('Polyester → sublimation or special inks', 'Поліестер → сублімація або спецфарби', 'Полиэстер → сублимация или спецкраски')],
      [t('Durability', 'Стійкість', 'Стойкость'), t('Screen print lasts the longest', 'Шовкографія найстійкіша', 'Шелкография самая стойкая'), t('We test washes on samples', 'Тестуємо прання на зразках', 'Тестируем стирки на образцах')],
      [t('Budget & timing', 'Бюджет і терміни', 'Бюджет и сроки'), t('We suggest the best balance', 'Запропонуємо найкращий баланс', 'Предложим лучший баланс'), t('Express possible for DTF', 'Для DTF можливий експрес', 'Для DTF возможен экспресс')],
    ] as [L, L, L][],
  },
  cases: { label: t('(cases)', '(кейси)', '(кейсы)'), title: t('Printed by us', 'Надруковано нами', 'Напечатано нами') },
};

export const deliveryPage = {
  title: t('Delivery support', 'Допомога з доставкою', 'Помощь с доставкой'),
  description: t(
    'We help with logistics — and we are honest about which part depends on us and which on the carrier.',
    'Допомагаємо з логістикою — і чесно кажемо, що залежить від нас, а що від перевізника.',
    'Помогаем с логистикой — и честно говорим, что зависит от нас, а что от перевозчика.',
  ),
  us: t('What we do', 'Що робимо ми', 'Что делаем мы'),
  usItems: [t('Pack every order safely', 'Надійно пакуємо кожне замовлення', 'Надёжно упаковываем каждый заказ'), t('Prepare documents and invoices', 'Готуємо документи й інвойси', 'Готовим документы и инвойсы'), t('Choose the carrier with you', 'Обираємо перевізника разом з вами', 'Выбираем перевозчика вместе с вами'), t('Share tracking and stay in touch', 'Даємо трекінг і тримаємо звʼязок', 'Даём трекинг и держим связь')],
  carrier: t('What depends on the carrier', 'Що залежить від перевізника', 'Что зависит от перевозчика'),
  carrierItems: [t('Transit time', 'Час у дорозі', 'Время в пути'), t('Customs clearance and duties', 'Митне оформлення й мита', 'Таможенное оформление и пошлины'), t('Handling during transport', 'Поводження з вантажем у дорозі', 'Обращение с грузом в пути'), t('Final-mile delivery', 'Доставка «останньої милі»', 'Доставка «последней мили»')],
};

export const audiencePage = {
  title: t('Who it’s for', 'Для кого', 'Для кого'),
  description: t(
    'We work with teams that care how their merch looks and feels — from a 30-person startup to a global brand.',
    'Працюємо з командами, яким не байдуже, як виглядає й відчувається їхній мерч — від стартапу на 30 людей до глобального бренду.',
    'Работаем с командами, которым не всё равно, как выглядит и ощущается их мерч — от стартапа на 30 человек до глобального бренда.',
  ),
  listLabel: t('Typical projects', 'Типові проєкти', 'Типичные проекты'),
  cta: t('See cases', 'Дивитись кейси', 'Смотреть кейсы'),
  items: [
    {
      title: t('Brands & companies', 'Бренди й компанії', 'Бренды и компании'),
      text: t('Team merch, onboarding kits and gifts for partners — consistent with your brand book and delivered per office.', 'Командний мерч, онбординг-набори й подарунки партнерам — за брендбуком і з доставкою в кожен офіс.', 'Командный мерч, онбординг-наборы и подарки партнёрам — по брендбуку и с доставкой в каждый офис.'),
      list: [t('Onboarding & welcome kits', 'Онбординг і welcome-набори', 'Онбординг и welcome-наборы'), t('Corporate gifts', 'Корпоративні подарунки', 'Корпоративные подарки'), t('Uniform & staff wear', 'Уніформа й одяг для персоналу', 'Униформа и одежда для персонала')],
      image: '/images/photo-team.webp',
    },
    {
      title: t('Communities & creators', 'Спільноти й автори', 'Сообщества и авторы'),
      text: t('Drops for clubs, podcasts and creators: small runs, honest margins, pieces fans actually wear.', 'Дропи для клубів, подкастів і авторів: малі тиражі, чесна маржа, речі, які фани справді носять.', 'Дропы для клубов, подкастов и авторов: малые тиражи, честная маржа, вещи, которые фанаты действительно носят.'),
      list: [t('Merch drops', 'Мерч-дропи', 'Мерч-дропы'), t('Club & crew apparel', 'Одяг для клубів і команд', 'Одежда для клубов и команд'), t('Limited editions', 'Лімітовані серії', 'Лимитированные серии')],
      image: '/images/photo-street.webp',
    },
    {
      title: t('Events & agencies', 'Події й агенції', 'События и агентства'),
      text: t('Staff wear and guest kits for conferences and festivals, packed per city or guest list and delivered on time.', 'Одяг для персоналу й набори для гостей конференцій і фестивалів — пакуємо по містах або списках і привозимо вчасно.', 'Одежда для персонала и наборы для гостей конференций и фестивалей — упаковываем по городам или спискам и привозим вовремя.'),
      list: [t('Staff & volunteer tees', 'Футболки для персоналу й волонтерів', 'Футболки для персонала и волонтёров'), t('Guest & speaker kits', 'Набори для гостей і спікерів', 'Наборы для гостей и спикеров'), t('White-label production', 'Виробництво під white label', 'Производство под white label')],
      image: '/images/photo-print.webp',
    },
  ],
};

export const casesPage = {
  title: t('Cases', 'Кейси', 'Кейсы'),
  description: t('Selected projects: what the client needed, what we made and how it turned out.', 'Вибрані проєкти: що було потрібно клієнту, що ми зробили й що з цього вийшло.', 'Избранные проекты: что было нужно клиенту, что мы сделали и что из этого вышло.'),
  filters: [t('Brands', 'Бренди', 'Бренды'), t('Communities', 'Спільноти', 'Сообщества'), t('Events', 'Події', 'События'), t('Gifts', 'Подарунки', 'Подарки'), t('Packaging', 'Пакування', 'Упаковка')],
};

export const casePage = {
  client: t('Client', 'Клієнт', 'Клиент'),
  year: t('Year', 'Рік', 'Год'),
  services: t('Services', 'Послуги', 'Услуги'),
  detailsTitle: t('Project details', 'Деталі проєкту', 'Детали проекта'),
  detailsNote: t('Numbers and photos are shared with the client’s permission. Want something similar? Tell us your idea and deadline.', 'Цифри й фото опубліковано з дозволу клієнта. Хочете щось схоже? Розкажіть про ідею й дедлайн.', 'Цифры и фото опубликованы с разрешения клиента. Хотите что-то похожее? Расскажите об идее и дедлайне.'),
  nextLabel: t('(more cases)', '(більше кейсів)', '(больше кейсов)'),
  nextTitle: t('Next projects', 'Наступні проєкти', 'Следующие проекты'),
};

export const blogPage = {
  title: t('Blog', 'Блог', 'Блог'),
  description: t('Notes on fabrics, print methods, production and how to make merch people keep.', 'Нотатки про тканини, методи друку, виробництво й мерч, який люди залишають собі.', 'Заметки о тканях, методах печати, производстве и мерче, который люди оставляют себе.'),
  filters: [t('Guides', 'Гайди', 'Гайды'), t('Materials', 'Матеріали', 'Материалы'), t('Print', 'Друк', 'Печать'), t('Behind the scenes', 'За лаштунками', 'За кулисами')],
  relatedLabel: t('(read next)', '(читати далі)', '(читать дальше)'),
  relatedTitle: t('More articles', 'Більше статей', 'Больше статей'),
  tip: t('(tip)', '(порада)', '(совет)'),
};

export const aboutPage = {
  statementTitle: t('ODF Lab ©2018\nDesigned and made in Odesa', 'ODF Lab ©2018\nСпроєктовано й зроблено в Одесі', 'ODF Lab ©2018\nСпроектировано и сделано в Одессе'),
  statementText: t(
    'We are a small team of designers, pattern makers and seamstresses. Making things locally is how we keep quality honest and stay close to the people who wear them.',
    'Ми невелика команда дизайнерів, конструкторів і швачок. Робити речі локально — наш спосіб тримати якість чесною й бути ближче до тих, хто їх носить.',
    'Мы небольшая команда дизайнеров, конструкторов и швей. Делать вещи локально — наш способ держать качество честным и быть ближе к тем, кто их носит.',
  ),
  left: t('Odesa', 'Одеса', 'Одесса'),
  right: t('Ukraine', 'Україна', 'Украина'),
  storyLabel: t('(our story)', '(наша історія)', '(наша история)'),
  storyTitle: t('Odesa Design\nn Factory Lab', 'Odesa Design\nn Factory Lab', 'Odesa Design\nn Factory Lab'),
  story1: t('ODF Lab started in 2018 as a small studio printing merch for friends. Today it is a team of designers, pattern makers and seamstresses with our own workshop in Odesa.', 'ODF Lab почався у 2018 як маленька студія, що друкувала мерч для друзів. Сьогодні це команда дизайнерів, конструкторів і швачок із власним цехом в Одесі.', 'ODF Lab начался в 2018 как маленькая студия, печатавшая мерч для друзей. Сегодня это команда дизайнеров, конструкторов и швей с собственным цехом в Одессе.'),
  story2: t('We work with brands, communities and agencies that want merch people choose to wear — not leave in a drawer.', 'Працюємо з брендами, спільнотами й агенціями, які хочуть мерч, що його обирають носити, а не залишають у шухляді.', 'Работаем с брендами, сообществами и агентствами, которые хотят мерч, который выбирают носить, а не оставляют в ящике.'),
  pillars: [
    [t('Design', 'Design', 'Design'), t('Every project starts as an idea', 'Кожен проєкт починається з ідеї', 'Каждый проект начинается с идеи'), t('The circle is the sketch: concept, references and the first lines on paper. We design merch around a story, not around a catalogue item.', 'Коло — це ескіз: концепт, референси й перші лінії на папері. Ми проєктуємо мерч навколо історії, а не позиції з каталогу.', 'Круг — это эскиз: концепт, референсы и первые линии на бумаге. Мы проектируем мерч вокруг истории, а не позиции из каталога.')],
    [t('Factory', 'Factory', 'Factory'), t('Then it is made by hand', 'Потім її роблять руками', 'Потом её делают руками'), t('The square is the workshop: cutting tables, machines and people who know every seam. Production happens under our own roof.', 'Квадрат — це цех: розкрійні столи, машини й люди, які знають кожен шов. Виробництво — під нашим дахом.', 'Квадрат — это цех: раскройные столы, машины и люди, которые знают каждый шов. Производство — под нашей крышей.')],
    [t('Lab', 'Lab', 'Lab'), t('And we keep experimenting', 'І ми продовжуємо експериментувати', 'И мы продолжаем экспериментировать'), t('The triangle is the lab: new fabrics, inks and finishes we test before they reach your order.', 'Трикутник — це лабораторія: нові тканини, фарби й обробки, які ми тестуємо до того, як вони потраплять у ваше замовлення.', 'Треугольник — это лаборатория: новые ткани, краски и обработки, которые мы тестируем до того, как они попадут в ваш заказ.')],
  ] as [L, L, L][],
  principlesLabel: t('(how we work)', '(як ми працюємо)', '(как мы работаем)'),
  principlesTitle: t('The principles behind every piece we make', 'Принципи, що стоять за кожною нашою річчю', 'Принципы, стоящие за каждой нашей вещью'),
  principles: [
    [t('(01) Honest materials', '(01) Чесні матеріали', '(01) Честные материалы'), t('We choose heavy cotton and fabrics we would wear ourselves.', 'Обираємо щільну бавовну й тканини, які носили б самі.', 'Выбираем плотный хлопок и ткани, которые носили бы сами.'), '/images/photo-fabrics.webp'],
    [t('(02) Made by hand', '(02) Зроблено руками', '(02) Сделано руками'), t('Cutting, sewing and finishing happen at our own tables.', 'Крій, пошив і обробка — за нашими власними столами.', 'Крой, пошив и обработка — за нашими собственными столами.'), '/images/photo-sewing.webp'],
    [t('(03) Every piece labelled', '(03) Кожна річ із біркою', '(03) Каждая вещь с биркой'), t('Each item carries a numbered label with season and batch.', 'На кожній речі — номерна бірка із сезоном і партією.', 'На каждой вещи — номерная бирка с сезоном и партией.'), '/images/photo-label.webp'],
    [t('(04) Built to last', '(04) Зроблено надовго', '(04) Сделано надолго'), t('We test washes on samples before a batch goes into production.', 'Тестуємо прання на зразках до запуску партії.', 'Тестируем стирки на образцах до запуска партии.'), '/images/photo-stack.webp'],
    [t('(05) Worn, not stored', '(05) Носять, а не зберігають', '(05) Носят, а не хранят'), t('We judge merch by how often people wear it.', 'Оцінюємо мерч за тим, як часто його носять.', 'Оцениваем мерч по тому, как часто его носят.'), '/images/photo-street.webp'],
  ] as [L, L, string][],
  teamLabel: t('(team)', '(команда)', '(команда)'),
  teamTitle: t('People behind it', 'Люди за цим', 'Люди за этим'),
  team: [
    ['Name Surname', t('Founder', 'Засновник', 'Основатель'), '/images/team-founder.webp'],
    ['Name Surname', t('Design lead', 'Арт-директор', 'Арт-директор'), '/images/team-design.webp'],
    ['Name Surname', t('Production', 'Виробництво', 'Производство'), '/images/team-production.webp'],
    ['Name Surname', t('Client manager', 'Менеджер клієнтів', 'Менеджер клиентов'), '/images/team-client.webp'],
  ] as [string, L, string][],
  community1: t('Made', 'Made', 'Made'),
  community2: t('to be worn', 'to be worn', 'to be worn'),
  communityText: t('New drops, behind-the-scenes of the workshop and projects we are proud of — follow along or just say hi.', 'Нові дропи, закулісся цеху й проєкти, якими пишаємося — стежте або просто напишіть привіт.', 'Новые дропы, закулисье цеха и проекты, которыми гордимся — следите или просто напишите привет.'),
};

export const agenciesPage = {
  title: t('For agencies', 'Агенціям', 'Агентствам'),
  description: t('A production partner for creative and event agencies: white label, your client stays yours.', 'Виробничий партнер для креативних та івент-агенцій: white label, ваш клієнт залишається вашим.', 'Производственный партнёр для креативных и ивент-агентств: white label, ваш клиент остаётся вашим.'),
  benefits: [
    [t('White label', 'White label', 'White label'), t('No ODF branding on packaging, labels or documents.', 'Жодного брендування ODF на пакуванні, бірках чи документах.', 'Никакого брендирования ODF на упаковке, бирках или документах.'), '/images/photo-design.webp'],
    [t('Fixed partner pricing', 'Фіксовані партнерські ціни', 'Фиксированные партнёрские цены'), t('Transparent rates so you can plan your margin.', 'Прозорі ставки, щоб ви могли планувати маржу.', 'Прозрачные ставки, чтобы вы могли планировать маржу.'), '/images/photo-sewing.webp'],
    [t('Packing per recipient', 'Пакування для кожного отримувача', 'Упаковка для каждого получателя'), t('Kits sorted by city, team or guest list.', 'Набори, розсортовані за містами, командами чи списками гостей.', 'Наборы, рассортированные по городам, командам или спискам гостей.'), '/images/photo-delivery.webp'],
  ] as [L, L, string][],
  howLabel: t('(how we work)', '(як ми працюємо)', '(как мы работаем)'),
  howTitle: t('How we work together', 'Як ми працюємо разом', 'Как мы работаем вместе'),
  how: [
    [t('01 Brief', '01 Бриф', '01 Бриф'), t('You share the brief and deadline', 'Ви надсилаєте бриф і дедлайн', 'Вы присылаете бриф и дедлайн')],
    [t('02 Offer', '02 Пропозиція', '02 Предложение'), t('We suggest products, methods and a price within 24 h', 'Пропонуємо вироби, методи й ціну протягом 24 год', 'Предлагаем изделия, методы и цену в течение 24 ч')],
    [t('03 Samples', '03 Зразки', '03 Образцы'), t('Samples for you and your client to approve', 'Зразки на погодження вам і вашому клієнту', 'Образцы на утверждение вам и вашему клиенту')],
    [t('04 Production', '04 Виробництво', '04 Производство'), t('We produce, check and pack', 'Виробляємо, перевіряємо й пакуємо', 'Производим, проверяем и упаковываем')],
    [t('05 Delivery', '05 Доставка', '05 Доставка'), t('Delivered to you or directly to the event', 'Доставляємо вам або одразу на подію', 'Доставляем вам или сразу на событие')],
  ] as [L, L][],
};

export const contactPage = {
  title: t('Let’s talk', 'Поговорімо', 'Давайте поговорим'),
  description: t('The fastest way is a message: tell us what you need, how many and by when.', 'Найшвидше — написати: що потрібно, скільки й до коли.', 'Быстрее всего — написать: что нужно, сколько и к какому сроку.'),
  telegram: t('Same team, same answers — if Telegram is your channel.', 'Та сама команда, ті самі відповіді — якщо вам зручніше Telegram.', 'Та же команда, те же ответы — если вам удобнее Telegram.'),
  whatsapp: t('Quick questions, photos of references, voice messages.', 'Швидкі питання, фото референсів, голосові.', 'Быстрые вопросы, фото референсов, голосовые.'),
  email: t('For documents, tenders and long briefs.', 'Для документів, тендерів і довгих брифів.', 'Для документов, тендеров и длинных брифов.'),
  openTelegram: t('Open Telegram', 'Відкрити Telegram', 'Открыть Telegram'),
  openWhatsapp: t('Open WhatsApp', 'Відкрити WhatsApp', 'Открыть WhatsApp'),
  fast: t('Replies in ~15 min', 'Відповідь за ~15 хв', 'Ответ за ~15 мин'),
  day: t('Replies within a day', 'Відповідь протягом дня', 'Ответ в течение дня'),
};

export const docsPage = {
  title: t('Documents', 'Документи', 'Документы'),
  description: t('Regulations and policies that describe how we work. Available in English, Ukrainian and Russian.', 'Регламенти й політики, що описують, як ми працюємо. Англійською, українською та російською.', 'Регламенты и политики, описывающие, как мы работаем. На английском, украинском и русском.'),
  items: [
    ['terms', t('Terms & conditions', 'Умови та положення', 'Условия и положения'), t('How orders, samples and payments work', 'Як працюють замовлення, зразки й оплата', 'Как работают заказы, образцы и оплата')],
    ['quality', t('Quality policy', 'Політика якості', 'Политика качества'), t('Our standards and how we check every batch', 'Наші стандарти й як ми перевіряємо кожну партію', 'Наши стандарты и как мы проверяем каждую партию')],
    ['cooperation', t('Cooperation terms', 'Умови співпраці', 'Условия сотрудничества'), t('Rules for working with clients and partners', 'Правила роботи з клієнтами й партнерами', 'Правила работы с клиентами и партнёрами')],
    ['privacy', t('Privacy policy', 'Політика конфіденційності', 'Политика конфиденциальности'), t('What data we collect and why', 'Які дані ми збираємо й навіщо', 'Какие данные мы собираем и зачем')],
  ] as [string, L, L][],
};
