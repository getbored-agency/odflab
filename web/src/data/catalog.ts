/* =========================================================
   Seed: products, collections, blog posts, case stories.
   Replaced by Sanity content once it is imported.
   ========================================================= */
import type { L } from './content';

const t = (en: string, uk: string, ru: string): L => ({ en, uk, ru });
const gsm = (n: number) => t(`${n} gsm`, `${n} г/м²`, `${n} г/м²`);

export type CatalogProduct = {
  slug: string;
  category: string;
  group: 'apparel' | 'headwear' | 'bags' | 'accessories' | 'packaging';
  types?: string[];
  title: L;
  meta: L;
  weight?: number;
  image: string;
  gallery?: string[];
};

const hoodie = (slug: string, en: string, uk: string, ru: string, weight: number, image: string, types: string[]): CatalogProduct => ({
  slug,
  category: 'hoodies',
  group: 'apparel',
  types,
  title: t(en, uk, ru),
  meta: gsm(weight),
  weight,
  image,
});

export const allProducts: CatalogProduct[] = [
  hoodie('heavy-hoodie-480', 'Heavy hoodie 480', 'Важке худі 480', 'Тяжёлое худи 480', 480, '/images/p-navy.webp', ['oversized', 'heavyweight']),
  hoodie('zip-hoodie', 'Zip hoodie', 'Худі на блискавці', 'Худи на молнии', 480, '/images/product-zip.webp', ['zip', 'heavyweight']),
  hoodie('classic-hoodie', 'Classic hoodie', 'Класичне худі', 'Классическое худи', 420, '/images/p-grey.webp', ['regular']),
  hoodie('oversized-hoodie', 'Oversized hoodie', 'Оверсайз худі', 'Оверсайз худи', 480, '/images/p-olive.webp', ['oversized', 'heavyweight']),
  hoodie('cropped-hoodie', 'Cropped hoodie', 'Укорочене худі', 'Укороченное худи', 380, '/images/p-cream.webp', ['oversized']),
  hoodie('heavy-hoodie-520', 'Heavy hoodie 520', 'Важке худі 520', 'Тяжёлое худи 520', 520, '/images/p-cream.webp', ['heavyweight']),
  hoodie('pullover-hoodie', 'Pullover hoodie', 'Худі-пуловер', 'Худи-пуловер', 380, '/images/p-halfzip.webp', ['regular']),
  hoodie('hooded-jacket', 'Hooded jacket', 'Куртка з капюшоном', 'Куртка с капюшоном', 460, '/images/p-jacket.webp', ['zip']),
  hoodie('boxy-hoodie', 'Boxy hoodie', 'Боксі худі', 'Бокси худи', 450, '/images/p-cobalt.webp', ['oversized']),
  hoodie('half-zip-hoodie', 'Half-zip hoodie', 'Худі халф-зип', 'Худи халф-зип', 400, '/images/p-halfzip.webp', ['zip']),
  hoodie('raglan-hoodie', 'Raglan hoodie', 'Худі реглан', 'Худи реглан', 420, '/images/p-navy.webp', ['regular']),
  hoodie('lightweight-hoodie', 'Lightweight hoodie', 'Легке худі', 'Лёгкое худи', 300, '/images/p-grey.webp', ['regular']),
  hoodie('garment-dyed-hoodie', 'Garment-dyed hoodie', 'Худі з фарбуванням виробу', 'Худи с окраской изделия', 440, '/images/product-zip.webp', ['oversized']),
  hoodie('fleece-lined-hoodie', 'Fleece-lined hoodie', 'Худі з начосом', 'Худи с начёсом', 500, '/images/p-halfzip.webp', ['heavyweight']),
  hoodie('vintage-wash-hoodie', 'Vintage wash hoodie', 'Худі вінтажне прання', 'Худи винтажная стирка', 420, '/images/p-navy.webp', ['regular']),
  hoodie('tech-hoodie', 'Tech hoodie', 'Тех-худі', 'Тех-худи', 340, '/images/p-cobalt.webp', ['regular']),
  { slug: 'oversized-tee', category: 't-shirts', group: 'apparel', title: t('Oversized tee', 'Оверсайз футболка', 'Оверсайз футболка'), meta: gsm(240), weight: 240, image: '/images/product-tee.webp' },
  { slug: 'boxy-tee', category: 't-shirts', group: 'apparel', title: t('Boxy tee', 'Боксі футболка', 'Бокси футболка'), meta: gsm(220), weight: 220, image: '/images/cat-tshirts.webp' },
  { slug: 'crewneck', category: 'sweatshirts', group: 'apparel', title: t('Crewneck', 'Світшот', 'Свитшот'), meta: gsm(380), weight: 380, image: '/images/p-crew.webp' },
  { slug: 'work-jacket', category: 'outerwear', group: 'apparel', title: t('Work jacket', 'Робоча куртка', 'Рабочая куртка'), meta: t('cotton twill', 'бавовняний твіл', 'хлопковый твил'), image: '/images/p-jacket.webp' },
  { slug: 'washed-cap', category: 'headwear', group: 'headwear', title: t('Washed cap', 'Кепка з вареної бавовни', 'Кепка из варёного хлопка'), meta: t('cotton', 'бавовна', 'хлопок'), image: '/images/p-cap.webp' },
  { slug: 'knit-beanie', category: 'headwear', group: 'headwear', title: t('Knit beanie', 'Вʼязана шапка', 'Вязаная шапка'), meta: t('merino', 'меринос', 'меринос'), image: '/images/product-beanie.webp' },
  { slug: 'canvas-tote', category: 'bags', group: 'bags', title: t('Canvas tote', 'Шопер з канвасу', 'Шопер из канваса'), meta: t('12 oz canvas', 'канвас 12 oz', 'канвас 12 oz'), image: '/images/p-tote.webp' },
  { slug: 'socks-pins', category: 'accessories', group: 'accessories', title: t('Socks & pins', 'Шкарпетки й значки', 'Носки и значки'), meta: t('set', 'набір', 'набор'), image: '/images/p-accs.webp' },
  { slug: 'gift-box', category: 'packaging', group: 'packaging', title: t('Gift box', 'Подарунковий бокс', 'Подарочный бокс'), meta: t('kraft', 'крафт', 'крафт'), image: '/images/product-giftset.webp' },
  { slug: 'mailer-box', category: 'packaging', group: 'packaging', title: t('Mailer box', 'Поштова коробка', 'Почтовая коробка'), meta: t('printed', 'з друком', 'с печатью'), image: '/images/p-pack.webp' },
];

export const categoryGroup: Record<string, CatalogProduct['group']> = {
  't-shirts': 'apparel',
  hoodies: 'apparel',
  sweatshirts: 'apparel',
  outerwear: 'apparel',
  headwear: 'headwear',
  bags: 'bags',
  accessories: 'accessories',
  packaging: 'packaging',
};

export type CatalogCollection = { slug: string; title: L; text: L; count: number; image: string; hero?: string; products: string[] };

export const allCollections: CatalogCollection[] = [
  { slug: 'new-year-essentials', title: t('New year essentials', 'Новорічна база', 'Новогодняя база'), text: t('Hoodies, beanies and gift boxes your team will actually wear.', 'Худі, шапки й подарункові бокси, які команда справді носитиме.', 'Худи, шапки и подарочные боксы, которые команда действительно будет носить.'), count: 12, image: '/images/product-giftset.webp', hero: '/images/collection-hero.webp', products: ['oversized-tee', 'knit-beanie', 'gift-box', 'zip-hoodie', 'classic-hoodie', 'washed-cap', 'socks-pins', 'crewneck'] },
  { slug: 'community-starter-kit', title: t('Community starter kit', 'Стартовий набір спільноти', 'Стартовый набор сообщества'), text: t('Tees, hoodies and stickers for a club or a crew.', 'Футболки, худі й наліпки для клубу чи команди.', 'Футболки, худи и наклейки для клуба или команды.'), count: 8, image: '/images/coll-kit.webp', products: ['oversized-tee', 'heavy-hoodie-480', 'washed-cap', 'canvas-tote'] },
  { slug: 'onboarding-box', title: t('Onboarding box', 'Онбординг-бокс', 'Онбординг-бокс'), text: t('Everything a new teammate needs on day one.', 'Усе, що потрібно новому колезі в перший день.', 'Всё, что нужно новому коллеге в первый день.'), count: 6, image: '/images/coll-onboard.webp', products: ['classic-hoodie', 'oversized-tee', 'socks-pins', 'mailer-box'] },
  { slug: 'event-conference', title: t('Event & conference', 'Подія й конференція', 'Событие и конференция'), text: t('Staff tees, lanyards, totes and giveaways.', 'Футболки для команди, ланʼярди, шопери й подарунки.', 'Футболки для команды, ланъярды, шоперы и подарки.'), count: 10, image: '/images/coll-event.webp', products: ['boxy-tee', 'canvas-tote', 'socks-pins', 'washed-cap'] },
  { slug: 'small-accessories', title: t('Small accessories', 'Дрібні аксесуари', 'Мелкие аксессуары'), text: t('Pins, keychains, socks, labels and patches.', 'Значки, брелоки, шкарпетки, бірки й нашивки.', 'Значки, брелоки, носки, бирки и нашивки.'), count: 14, image: '/images/p-accs.webp', products: ['socks-pins', 'knit-beanie', 'washed-cap', 'canvas-tote'] },
  { slug: 'workwear-capsule', title: t('Workwear capsule', 'Капсула воркволл', 'Капсула воркволл'), text: t('Jackets and uniforms that look like a brand.', 'Куртки й уніформа, що виглядають як бренд.', 'Куртки и униформа, которые выглядят как бренд.'), count: 5, image: '/images/p-jacket.webp', products: ['work-jacket', 'hooded-jacket', 'washed-cap', 'crewneck'] },
];

export type Post = { slug: string; tag: string; minutes: number; date: string; title: L; excerpt: L; image: string; featured?: boolean };

export const postTags: Record<string, L> = {
  guides: t('Guide', 'Гайд', 'Гайд'),
  materials: t('Materials', 'Матеріали', 'Материалы'),
  print: t('Print', 'Друк', 'Печать'),
  behind: t('Behind the scenes', 'За лаштунками', 'За кулисами'),
};

export const posts: Post[] = [
  { slug: 'screen-print-vs-dtf', tag: 'guides', minutes: 8, date: '2026-11-20', featured: true, title: t('Screen print vs DTF: how to choose', 'Шовкографія чи DTF: як обрати', 'Шелкография или DTF: как выбрать'), excerpt: t('Run size, colours, fabric and budget — a practical guide to picking the right method for your merch.', 'Тираж, кольори, тканина й бюджет — практичний гайд, як обрати метод для вашого мерчу.', 'Тираж, цвета, ткань и бюджет — практический гайд, как выбрать метод для вашего мерча.'), image: '/images/photo-print.webp' },
  { slug: 'fabric-weights-explained', tag: 'materials', minutes: 5, date: '2026-11-02', title: t('Fabric weights explained', 'Щільність тканин простими словами', 'Плотность тканей простыми словами'), excerpt: t('What 180, 240 and 480 gsm actually mean on your body.', 'Що насправді означають 180, 240 і 480 г/м² на тілі.', 'Что на самом деле значат 180, 240 и 480 г/м² на теле.'), image: '/images/photo-label.webp' },
  { slug: 'from-sketch-to-tech-pack', tag: 'guides', minutes: 7, date: '2026-10-18', title: t('From sketch to tech pack', 'Від ескізу до техпаку', 'От эскиза до техпака'), excerpt: t('How an idea becomes a document any factory understands.', 'Як ідея стає документом, зрозумілим будь-якій фабриці.', 'Как идея становится документом, понятным любой фабрике.'), image: '/images/photo-design.webp' },
  { slug: 'a-day-at-the-workshop', tag: 'behind', minutes: 4, date: '2026-10-01', title: t('A day at the workshop', 'Один день у цеху', 'Один день в цеху'), excerpt: t('From the morning cut to the evening quality check.', 'Від ранкового крою до вечірньої перевірки якості.', 'От утреннего кроя до вечерней проверки качества.'), image: '/images/photo-sewing.webp' },
  { slug: 'packaging-people-keep', tag: 'guides', minutes: 6, date: '2026-09-12', title: t('Packaging people keep', 'Пакування, яке залишають', 'Упаковка, которую оставляют'), excerpt: t('Boxes and tissue that make the unboxing part of the gift.', 'Коробки й папір, що роблять розпакування частиною подарунка.', 'Коробки и бумага, которые делают распаковку частью подарка.'), image: '/images/photo-gift.webp' },
  { slug: 'embroidery-on-headwear', tag: 'print', minutes: 4, date: '2026-08-30', title: t('Embroidery on headwear', 'Вишивка на головних уборах', 'Вышивка на головных уборах'), excerpt: t('Caps, beanies and what sizes of logos really work.', 'Кепки, шапки й які розміри логотипів справді працюють.', 'Кепки, шапки и какие размеры логотипов действительно работают.'), image: '/images/photo-fabrics.webp' },
  { slug: 'small-accessories-big-effect', tag: 'guides', minutes: 5, date: '2026-08-14', title: t('Small accessories, big effect', 'Дрібні аксесуари, великий ефект', 'Мелкие аксессуары, большой эффект'), excerpt: t('Socks, pins and patches that finish a drop.', 'Шкарпетки, значки й нашивки, що завершують дроп.', 'Носки, значки и нашивки, которые завершают дроп.'), image: '/images/photo-accs.webp' },
];

/* ---------- Long-form content (case story / article) ---------- */
export type Block =
  | { type: 'lead'; text: L }
  | { type: 'p'; text: L; muted?: boolean }
  | { type: 'h2'; text: L; label?: string }
  | { type: 'list'; label: L; items: L[] }
  | { type: 'figure'; image: string; caption: L; wide?: boolean }
  | { type: 'quote'; text: L }
  | { type: 'table'; head: L[]; rows: L[][] };

export const caseStories: Record<string, { meta: [L, L][]; blocks: Block[][]; details: [L, L][] }> = {
  'community-drop': {
    meta: [
      [t('Client', 'Клієнт', 'Клиент'), t('Running community', 'Бігова спільнота', 'Беговое сообщество')],
      [t('Year', 'Рік', 'Год'), t('2026', '2026', '2026')],
      [t('Services', 'Послуги', 'Услуги'), t('Design, production', 'Дизайн, виробництво', 'Дизайн, производство')],
    ],
    blocks: [
      [
        { type: 'lead', text: t('A running community of 4 000 people wanted a drop members would wear outside of runs — not another event tee that ends up in a drawer.', 'Бігова спільнота на 4 000 людей хотіла дроп, який учасники носитимуть і поза забігами — а не ще одну футболку з події, що осяде в шухляді.', 'Беговое сообщество на 4 000 человек хотело дроп, который участники будут носить и вне забегов — а не ещё одну футболку с события, которая осядет в ящике.') },
        { type: 'p', text: t('The club had plenty of event shirts already. What was missing was clothing that works on a Monday morning and still quietly says “we run together”. We had three weeks, four models and 600 pieces to get there.', 'Футболок із подій у клубу вже вистачало. Бракувало одягу, який пасує в понеділок зранку й тихо каже «ми бігаємо разом». На це було три тижні, чотири моделі й 600 речей.', 'Футболок с событий у клуба уже хватало. Не хватало одежды, которая подходит в понедельник утром и тихо говорит «мы бегаем вместе». На это было три недели, четыре модели и 600 вещей.') },
        { type: 'p', text: t('The brief was short: no loud prints, no slogans, nothing that screams “event”. Members wanted pieces they would buy in a shop anyway — and the club wanted every piece to feel like it belonged to the community.', 'Бриф був короткий: жодних гучних принтів, слоганів і нічого, що кричить «подія». Учасники хотіли речі, які й так купили б у магазині, а клуб — щоб кожна з них відчувалася частиною спільноти.', 'Бриф был коротким: никаких громких принтов, слоганов и ничего, что кричит «событие». Участники хотели вещи, которые и так купили бы в магазине, а клуб — чтобы каждая из них ощущалась частью сообщества.') },
      ],
      [{ type: 'figure', image: '/images/photo-portrait.webp', caption: t('(IMG. 01) Sampling the heavyweight hoodie in our workshop', '(IMG. 01) Зразок важкого худі в нашому цеху', '(IMG. 01) Образец тяжёлого худи в нашем цеху'), wide: true }],
      [
        { type: 'h2', text: t('The challenge', 'Завдання', 'Задача') },
        { type: 'p', text: t('Members already owned lots of merch, and most of it was bright, loud and worn only on race day. The new drop had to feel like real clothing first and club merch second.', 'Мерчу в учасників було багато, і більшість — яскравий, гучний і для дня забігу. Новий дроп мав бути передусім одягом, а вже потім мерчем клубу.', 'Мерча у участников было много, и большая часть — яркий, громкий и для дня забега. Новый дроп должен был быть прежде всего одеждой, а уже потом мерчем клуба.') },
        { type: 'p', text: t('The budget allowed four items. They had to share one palette and work together as a set.', 'Бюджет дозволяв чотири вироби. Вони мали мати одну палітру й працювати разом як комплект.', 'Бюджет позволял четыре изделия. У них должна была быть одна палитра, и они должны были работать вместе как комплект.') },
        { type: 'p', text: t('There were practical limits too. The club had no in-house designer, sizes had to work for 18-year-old sprinters and 60-year-old marathoners, and everything had to be ready before the spring season opened.', 'Були й практичні обмеження. У клубу не було власного дизайнера, розміри мали пасувати і 18-річним спринтерам, і 60-річним марафонцям, а все — бути готовим до відкриття весняного сезону.', 'Были и практические ограничения. У клуба не было своего дизайнера, размеры должны были подходить и 18-летним спринтерам, и 60-летним марафонцам, а всё — быть готовым к открытию весеннего сезона.') },
      ],
      [
        { type: 'h2', text: t('What we did', 'Що ми зробили', 'Что мы сделали') },
        { type: 'p', text: t('We built the drop around a quiet navy and off-white palette. Instead of big logos we used tonal embroidery on the chest and a numbered woven label inside every piece.', 'Побудували дроп навколо спокійної палітри темно-синього й молочного. Замість великих логотипів — тональна вишивка на грудях і номерна жаккардова бірка в кожній речі.', 'Построили дроп вокруг спокойной палитры тёмно-синего и молочного. Вместо больших логотипов — тональная вышивка на груди и номерная жаккардовая бирка в каждой вещи.') },
        { type: 'p', text: t('Heavy 480 gsm fleece for the hoodie and crewneck, a boxy 240 gsm tee and a washed cotton cap. Samples were approved in five days; production took two weeks.', 'Щільний фліс 480 г/м² для худі й світшота, боксі футболка 240 г/м² і кепка з вареної бавовни. Зразки погодили за п’ять днів, виробництво зайняло два тижні.', 'Плотный флис 480 г/м² для худи и свитшота, бокси футболка 240 г/м² и кепка из варёного хлопка. Образцы согласовали за пять дней, производство заняло две недели.') },
        {
          type: 'list',
          label: t('What went into the drop', 'Що увійшло в дроп', 'Что вошло в дроп'),
          items: [
            t('Heavyweight hoodie, 480 gsm, tonal chest embroidery', 'Важке худі, 480 г/м², тональна вишивка на грудях', 'Тяжёлое худи, 480 г/м², тональная вышивка на груди'),
            t('Crewneck, 420 gsm, embroidered club number on the sleeve', 'Світшот, 420 г/м², вишитий номер клубу на рукаві', 'Свитшот, 420 г/м², вышитый номер клуба на рукаве'),
            t('Boxy t-shirt, 240 gsm, small screen print on the back', 'Боксі футболка, 240 г/м², невеликий принт на спині', 'Бокси футболка, 240 г/м², небольшой принт на спине'),
            t('Washed cotton cap with a woven label', 'Кепка з вареної бавовни з жаккардовою біркою', 'Кепка из варёного хлопка с жаккардовой биркой'),
            t('Numbered woven label and care tag in every piece', 'Номерна жаккардова бірка й етикетка догляду в кожній речі', 'Номерная жаккардовая бирка и этикетка ухода в каждой вещи'),
          ],
        },
      ],
      [
        { type: 'h2', text: t('How it went', 'Як це було', 'Как это было') },
        { type: 'p', text: t('Week one went into design and sampling. We showed three palette options and two embroidery sizes on real fabric, and the club voted in a members’ chat — which also built some hype before the launch.', 'Перший тиждень пішов на дизайн і зразки. Ми показали три варіанти палітри й два розміри вишивки на справжній тканині, а клуб проголосував у чаті учасників — це ще й підігріло інтерес до запуску.', 'Первая неделя ушла на дизайн и образцы. Мы показали три варианта палитры и два размера вышивки на настоящей ткани, а клуб проголосовал в чате участников — это ещё и подогрело интерес к запуску.') },
        { type: 'p', text: t('Weeks two and three were production: cutting and sewing in our workshop, embroidery in-house, screen print on the tees. Every batch went through a quality check before packing, and orders were packed per member with their name on the box.', 'Другий і третій тижні — виробництво: крій і пошиття в нашому цеху, вишивка у себе, шовкографія на футболках. Кожна партія проходила контроль якості перед пакуванням, а замовлення пакували під кожного учасника з його ім’ям на коробці.', 'Вторая и третья недели — производство: крой и пошив в нашем цеху, вышивка у себя, шелкография на футболках. Каждая партия проходила контроль качества перед упаковкой, а заказы упаковывали под каждого участника с его именем на коробке.') },
      ],
      [{ type: 'figure', image: '/images/photo-sewing.webp', caption: t('(IMG. 02) Finished hoodies before packing', '(IMG. 02) Готові худі перед пакуванням', '(IMG. 02) Готовые худи перед упаковкой') }],
      [
        { type: 'h2', text: t('The result', 'Результат', 'Результат') },
        { type: 'p', text: t('The drop sold out in four days. Two months later the club ordered a second run with two new colours.', 'Дроп розкупили за чотири дні. За два місяці клуб замовив другий тираж у двох нових кольорах.', 'Дроп раскупили за четыре дня. Через два месяца клуб заказал второй тираж в двух новых цветах.') },
        { type: 'quote', text: t('“People wear it to the office now — that never happened with our old merch.”', '«Тепер це носять в офіс — з нашим старим мерчем такого не було.»', '«Теперь это носят в офис — с нашим старым мерчем такого не было.»') },
        { type: 'p', text: t('— Club founder', '— Засновник клубу', '— Основатель клуба'), muted: true },
        { type: 'p', text: t('For us the best metric was simple: a month after the drop, members were sending photos of the hoodies at work, on trips and on long Sunday runs.', 'Для нас найкраща метрика була простою: через місяць після дропу учасники надсилали фото в худі на роботі, у поїздках і на довгих недільних пробіжках.', 'Для нас лучшая метрика была простой: через месяц после дропа участники присылали фото в худи на работе, в поездках и на длинных воскресных пробежках.') },
      ],
    ],
    details: [
      [t('Client', 'Клієнт', 'Клиент'), t('Running community, 4 000 members', 'Бігова спільнота, 4 000 учасників', 'Беговое сообщество, 4 000 участников')],
      [t('Task', 'Завдання', 'Задача'), t('A drop people wear outside of runs, not only at events', 'Дроп, який носять і поза забігами', 'Дроп, который носят и вне забегов')],
      [t('Services', 'Послуги', 'Услуги'), t('Design, sampling, screen print, embroidery, packing', 'Дизайн, зразки, шовкографія, вишивка, пакування', 'Дизайн, образцы, шелкография, вышивка, упаковка')],
      [t('Items', 'Вироби', 'Изделия'), t('Hoodie, crewneck, t-shirt, cap', 'Худі, світшот, футболка, кепка', 'Худи, свитшот, футболка, кепка')],
      [t('Volume', 'Обсяг', 'Объём'), t('600 pieces · 4 models', '600 речей · 4 моделі', '600 вещей · 4 модели')],
      [t('Timeline', 'Терміни', 'Сроки'), t('3 weeks from brief to delivery', '3 тижні від брифу до доставки', '3 недели от брифа до доставки')],
    ],
  },
};

export const articles: Record<string, Block[][]> = {
  'screen-print-vs-dtf': [
    [
      { type: 'h2', text: t('(intro)', '(вступ)', '(вступление)'), label: 'intro' },
      { type: 'lead', text: t('Both methods put your artwork on fabric, but they work very differently. The right choice depends on run size, number of colours, fabric and how long the print has to last.', 'Обидва методи переносять макет на тканину, але працюють зовсім по-різному. Вибір залежить від тиражу, кількості кольорів, тканини й того, скільки має жити принт.', 'Оба метода переносят макет на ткань, но работают совсем по-разному. Выбор зависит от тиража, количества цветов, ткани и того, сколько должен жить принт.') },
      { type: 'p', text: t('We get this question in almost every first call. Below is how we decide in practice — without jargon, with real numbers from our workshop.', 'Це питання ми чуємо майже в кожному першому дзвінку. Нижче — як ми вирішуємо на практиці, без жаргону й з реальними цифрами з цеху.', 'Этот вопрос мы слышим почти в каждом первом звонке. Ниже — как мы решаем на практике, без жаргона и с реальными цифрами из цеха.') },
    ],
    [
      { type: 'h2', text: t('Screen print', 'Шовкографія', 'Шелкография'), label: '01' },
      { type: 'p', text: t('Ink is pushed through a mesh stencil, one screen per colour. Setup takes time, so it pays off on larger runs — and the print lasts as long as the garment.', 'Фарба продавлюється крізь сітку-трафарет, по одному трафарету на колір. Підготовка займає час, тож метод окуповується на більших тиражах — а принт живе стільки ж, скільки річ.', 'Краска продавливается через сетку-трафарет, по одному трафарету на цвет. Подготовка занимает время, поэтому метод окупается на больших тиражах — а принт живёт столько же, сколько вещь.') },
      { type: 'p', text: t('Best for: 50+ pieces, few flat colours, cotton.', 'Найкраще для: від 50 шт, кілька плашкових кольорів, бавовна.', 'Лучше всего для: от 50 шт, несколько плашечных цветов, хлопок.') },
      { type: 'list', label: t('Good for', 'Підходить для', 'Подходит для'), items: [t('Runs from 50 pieces', 'Тиражів від 50 шт', 'Тиражей от 50 шт'), t('1–4 flat colours', '1–4 плашкових кольорів', '1–4 плашечных цветов'), t('Cotton and cotton blends', 'Бавовни й сумішей', 'Хлопка и смесей'), t('Prints that must survive hundreds of washes', 'Принтів, що мають витримати сотні прань', 'Принтов, которые должны выдержать сотни стирок')] },
      { type: 'list', label: t('Keep in mind', 'Варто знати', 'Стоит учесть'), items: [t('Each colour needs its own screen — setup adds cost on small runs', 'Кожному кольору потрібна своя сітка — на малих тиражах це додає вартості', 'Каждому цвету нужна своя сетка — на малых тиражах это добавляет стоимости'), t('Photos and smooth gradients are hard to reproduce', 'Фото й плавні градієнти відтворити складно', 'Фото и плавные градиенты воспроизвести сложно')] },
    ],
    [{ type: 'figure', image: '/images/photo-print.webp', caption: t('(IMG. 01) Screen printing a one-colour design on heavyweight cotton', '(IMG. 01) Шовкографія в один колір на щільній бавовні', '(IMG. 01) Шелкография в один цвет на плотном хлопке'), wide: true }],
    [
      { type: 'h2', text: t('DTF', 'DTF', 'DTF'), label: '02' },
      { type: 'p', text: t('The design is printed on film and heat-pressed onto fabric. No screens, so any number of colours and even a single piece are possible.', 'Макет друкується на плівці й переноситься на тканину пресом. Без трафаретів — тож можлива будь-яка кількість кольорів і навіть одна річ.', 'Макет печатается на плёнке и переносится на ткань прессом. Без трафаретов — поэтому возможно любое количество цветов и даже одна вещь.') },
      { type: 'p', text: t('Best for: small runs, photos and gradients, mixed fabrics.', 'Найкраще для: малих тиражів, фото й градієнтів, змішаних тканин.', 'Лучше всего для: малых тиражей, фото и градиентов, смешанных тканей.') },
      { type: 'list', label: t('Good for', 'Підходить для', 'Подходит для'), items: [t('From 1 to ~50 pieces', 'Від 1 до ~50 шт', 'От 1 до ~50 шт'), t('Photos, gradients, many colours', 'Фото, градієнтів, багатьох кольорів', 'Фото, градиентов, многих цветов'), t('Mixed fabrics, including polyester', 'Змішаних тканин, зокрема поліестеру', 'Смешанных тканей, включая полиэстер'), t('Fast turnaround and personalised names', 'Швидкі терміни й персональні імена', 'Быстрые сроки и персональные имена')] },
      { type: 'list', label: t('Keep in mind', 'Варто знати', 'Стоит учесть'), items: [t('The print sits on top of the fabric and feels slightly thicker', 'Принт лежить поверх тканини й відчувається трохи щільнішим', 'Принт лежит поверх ткани и ощущается чуть плотнее'), t('Large solid areas are less breathable than screen print', 'Великі суцільні заливки дихають гірше, ніж шовкографія', 'Большие сплошные заливки дышат хуже, чем шелкография')] },
    ],
    [
      { type: 'h2', text: t('Side by side', 'Порівняння', 'Сравнение'), label: '03' },
      { type: 'p', text: t('A quick comparison for a typical hoodie order. Prices depend on fabric and artwork, so treat this as a direction, not a quote.', 'Коротке порівняння для типового замовлення худі. Ціни залежать від тканини й макета, тож це орієнтир, а не кошторис.', 'Короткое сравнение для типичного заказа худи. Цены зависят от ткани и макета, так что это ориентир, а не смета.') },
      {
        type: 'table',
        head: [t('', '', ''), t('Screen print', 'Шовкографія', 'Шелкография'), t('DTF', 'DTF', 'DTF')],
        rows: [
          [t('Minimum run', 'Мінімальний тираж', 'Минимальный тираж'), t('50 pcs', '50 шт', '50 шт'), t('1 pc', '1 шт', '1 шт')],
          [t('Colours', 'Кольори', 'Цвета'), t('1–4 flat', '1–4 плашкові', '1–4 плашечных'), t('Unlimited', 'Без обмежень', 'Без ограничений')],
          [t('Durability', 'Стійкість', 'Стойкость'), t('Very high', 'Дуже висока', 'Очень высокая'), t('High', 'Висока', 'Высокая')],
          [t('Price on 300 pcs', 'Ціна на 300 шт', 'Цена на 300 шт'), t('Lower', 'Нижча', 'Ниже'), t('Higher', 'Вища', 'Выше')],
          [t('Lead time', 'Терміни', 'Сроки'), t('2–3 weeks', '2–3 тижні', '2–3 недели'), t('From 5 days', 'Від 5 днів', 'От 5 дней')],
        ],
      },
    ],
    [
      { type: 'h2', text: t('Our rule of thumb', 'Наше правило', 'Наше правило'), label: '04' },
      { type: 'p', text: t('Under 50 pieces or a complex artwork — DTF. Over 100 pieces with a simple logo — screen print. Everything in between we decide together after seeing the artwork and the fabric.', 'До 50 шт або складний макет — DTF. Понад 100 шт із простим логотипом — шовкографія. Усе між цим вирішуємо разом, побачивши макет і тканину.', 'До 50 шт или сложный макет — DTF. Больше 100 шт с простым логотипом — шелкография. Всё между этим решаем вместе, увидев макет и ткань.') },
      { type: 'p', text: t('Often the best answer is a mix: screen print for the main logo, DTF for personalised names on the back.', 'Часто найкраща відповідь — поєднання: шовкографія для головного логотипа, DTF для персональних імен на спині.', 'Часто лучший ответ — сочетание: шелкография для главного логотипа, DTF для персональных имён на спине.') },
    ],
    [{ type: 'quote', text: t('Not sure? Send us the artwork and quantity — we’ll suggest the method and show a sample.', 'Сумніваєтесь? Надішліть макет і кількість — порадимо метод і покажемо зразок.', 'Сомневаетесь? Пришлите макет и количество — посоветуем метод и покажем образец.') }],
  ],
};
