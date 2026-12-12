/* =========================================================
   All copy lives here (UI strings + seed content).
   Collections (categories, products, cases, reviews, FAQ) are
   fetched from Sanity when it has content; these seeds are the
   fallback and the source for the initial Sanity import.
   ========================================================= */
import type { Locale } from '../lib/i18n';

type L<T = string> = Record<Locale, T>;

/* ---------- Site settings (replaced by Sanity siteSettings) ---------- */
export const site = {
  name: 'ODF Lab',
  telegram: 'https://t.me/odflab',
  whatsapp: 'https://wa.me/000000000000',
  email: 'hello@odf-lab.com',
  address: { uk: 'Злота 44, Варшава', en: 'Zlota 44, Warsaw' } as L,
  since: 2018,
};

/* ---------- Navigation ---------- */
export const nav: { href: string; label: L }[] = [
  { href: '/catalog', label: { uk: 'Каталог', en: 'Catalog' } },
  { href: '/services', label: { uk: 'Послуги', en: 'Services' } },
  { href: '/cases', label: { uk: 'Кейси', en: 'Cases' } },
  { href: '/blog', label: { uk: 'Блог', en: 'Blog' } },
  { href: '/about', label: { uk: 'Про нас', en: 'About' } },
];

export const footerNav: { href: string; label: L }[] = [
  { href: '/catalog', label: { uk: 'Каталог', en: 'Catalog' } },
  { href: '/collections', label: { uk: 'Колекції', en: 'Collections' } },
  { href: '/services', label: { uk: 'Послуги', en: 'Services' } },
  { href: '/cases', label: { uk: 'Кейси', en: 'Cases' } },
  { href: '/blog', label: { uk: 'Блог', en: 'Blog' } },
  { href: '/about', label: { uk: 'Про нас', en: 'About' } },
];

export const legalNav: { href: string; label: L }[] = [
  { href: '/docs/terms', label: { uk: 'Умови та положення', en: 'Terms & conditions' } },
  { href: '/docs/privacy', label: { uk: 'Політика конфіденційності', en: 'Privacy policy' } },
  { href: '/docs/cooperation', label: { uk: 'Умови співпраці', en: 'Cooperation terms' } },
  { href: '/docs/quality', label: { uk: 'Політика якості', en: 'Quality policy' } },
];

/* ---------- Global UI strings ---------- */
export const ui = {
  telegram: { uk: 'Telegram', en: 'Telegram' },
  whatsapp: { uk: 'WhatsApp', en: 'WhatsApp' },
  menu: { uk: 'Меню', en: 'Menu' },
  close: { uk: 'Закрити', en: 'Close' },
  home: { uk: 'Головна', en: 'Home' },
  prev: { uk: 'Попередній', en: 'Previous' },
  next: { uk: 'Наступний', en: 'Next' },
  models: { uk: 'моделей', en: 'models' },
  language: { uk: 'Мова', en: 'Language' },
  footer: {
    label: { uk: '(12) почати проєкт', en: '(12) start a project' },
    title: { uk: 'Є ідея?\nЗробімо її', en: 'Have an idea?\nLet’s make it' },
    text: {
      uk: 'Напишіть нам у Telegram або WhatsApp — відповідаємо швидко й рахуємо вартість протягом дня.',
      en: 'Write us in Telegram or WhatsApp — we answer fast and estimate the cost within a day.',
    },
    tagline: { uk: 'Зроблено, щоб вирізнятись.\nЗроблено, щоб носити.', en: 'Made to be distinct.\nMade to be worn.' },
    navigation: { uk: 'Навігація', en: 'Navigation' },
    contact: { uk: 'Контакти', en: 'Contact' },
    legal: { uk: 'Документи', en: 'Legal' },
    copyright: { uk: 'odf lab — odesa design & factory lab', en: 'odf lab — odesa design & factory lab' },
    backToTop: { uk: 'нагору ↑', en: 'back to top ↑' },
  },
} satisfies Record<string, unknown>;

/* ---------- Home page ---------- */
export const home = {
  meta: {
    title: { uk: 'ODF Lab — дизайн і виробництво мерчу', en: 'ODF Lab — merch design & production' },
    description: {
      uk: 'Проєктуємо й виробляємо одяг і мерч для спільнот, брендів і подій. Від першого ескізу до коробки біля ваших дверей.',
      en: 'We design and produce clothing and merch for communities, brands and events. From the first sketch to the box at your door.',
    },
  },
  hero: {
    description: {
      uk: 'Проєктуємо й виробляємо одяг і мерч для спільнот. Речі, що вирізняють людей і роблять їх ближчими до своїх.',
      en: 'Designing and producing clothing and merch for communities. Pieces that set people apart and bring them closer to their own.',
    },
    cta: { uk: 'Дивитись каталог', en: 'Discover catalog' },
    title: { uk: 'Зроблено, щоб носити', en: 'Made to be worn' },
    since: { uk: 'з 2018', en: 'since 2018' },
  },
  manifesto: {
    label: { uk: '(про ODF Lab)', en: '(about ODF Lab)' },
    statement: {
      uk: 'Ми проєктуємо й виробляємо мерч, який люди справді залишають собі — від першого ескізу до коробки біля дверей, під одним дахом в Одесі.',
      en: 'We design and produce merch people actually keep — from the first sketch to the box at your door, under one roof in Odesa.',
    },
    cta: { uk: 'Про нас', en: 'About us' },
    note: { uk: 'З 2018 · 300+ проєктів', en: 'Since 2018 · 300+ projects' },
    clients: { uk: 'Нам довіряють', en: 'Trusted by' },
  },
  services: {
    label: { uk: '(що ми робимо)', en: '(what we do)' },
    title: { uk: 'Послуги', en: 'Services' },
    includes: { uk: 'Включає', en: 'Includes' },
    cta: { uk: 'Детальніше', en: 'Learn more' },
  },
  pause: {
    label: { uk: '(IMG. 05) Наш цех, Одеса', en: '(IMG. 05) Our workshop, Odesa' },
    text: {
      uk: 'Кожна річ проходить через ті самі руки, ті самі столи й ту саму перевірку якості.',
      en: 'Every piece passes through the same hands, the same tables and the same quality check.',
    },
  },
  catalog: {
    label: { uk: '(04) каталог', en: '(04) catalog' },
    title: { uk: 'Що ми виробляємо', en: 'What we produce' },
    cta: { uk: 'Весь каталог', en: 'View full catalog' },
  },
  process: {
    label: { uk: '(процес)', en: '(process)' },
    title: { uk: 'Як ми працюємо', en: 'How we work' },
  },
  collection: {
    label: { uk: '(05) колекції', en: '(05) collections' },
    title: { uk: 'Готові ідеї', en: 'Ready-made ideas' },
    cta: { uk: 'Дивитись колекцію', en: 'View collection' },
    all: { uk: 'Усі колекції', en: 'All collections' },
    overline: { uk: 'колекція', en: 'collection' },
  },
  numbers: {
    label: { uk: '(07) у цифрах', en: '(07) in numbers' },
    title: { uk: 'Чому команди повертаються', en: 'Why teams come back' },
  },
  cases: {
    label: { uk: '(06) кейси', en: '(06) cases' },
    title: { uk: 'Вибрані роботи', en: 'Selected work' },
    head: {
      client: { uk: 'Клієнт', en: 'Client' },
      project: { uk: 'Проєкт', en: 'Project' },
      category: { uk: 'Категорія', en: 'Category' },
      year: { uk: 'Рік', en: 'Year' },
    },
    cta: { uk: 'Усі кейси', en: 'All cases' },
  },
  reviews: {
    label: { uk: '(10) відгуки', en: '(10) reviews' },
    title: { uk: 'Що кажуть клієнти', en: 'What clients say' },
    cta: { uk: 'Дивитись кейс', en: 'View case' },
  },
  faq: {
    label: { uk: '(11) faq', en: '(11) faq' },
    title: { uk: 'Питання', en: 'Questions' },
    cta: { uk: 'Усі питання', en: 'All questions' },
  },
};

/* =========================================================
   Seed collections
   ========================================================= */

export type Service = {
  slug: string;
  title: L;
  text: L;
  includes: L<string[]>;
  image: string;
  figTitle: string;
};

export const services: Service[] = [
  {
    slug: 'design',
    title: { uk: 'Дизайн', en: 'Design' },
    text: {
      uk: 'Перетворюємо ідею на річ, яку хочеться носити: концепт, принти й графіка, лекала і техпак, зрозумілий будь-якому виробництву.',
      en: 'We turn an idea into something people want to wear: concept, prints and graphics, patterns and a tech pack your factory understands.',
    },
    includes: {
      uk: ['Концепт і мудборд', 'Принти й графіка', 'Файли для вишивки', 'Лекала і техпак'],
      en: ['Concept & moodboard', 'Prints & graphics', 'Embroidery files', 'Patterns & tech pack'],
    },
    image: '/images/fig-flat.webp',
    figTitle: 'TECH FLAT',
  },
  {
    slug: 'production',
    title: { uk: 'Виробництво', en: 'Production' },
    text: {
      uk: 'Крій, пошив, нанесення й обробка у власному цеху. Контролюємо кожен етап і тримаємо терміни.',
      en: 'Cutting, sewing, printing and finishing in our own workshop. We control every step and keep the deadlines.',
    },
    includes: {
      uk: ['Крій і пошив', 'Шовкографія, DTF, вишивка', 'Бірки й фурнітура', 'Контроль якості'],
      en: ['Cutting & sewing', 'Screen print, DTF, embroidery', 'Labels & trims', 'Quality control'],
    },
    image: '/images/fig-sewing.webp',
    figTitle: 'SEWING',
  },
  {
    slug: 'delivery',
    title: { uk: 'Доставка', en: 'Delivery support' },
    text: {
      uk: 'Пакуємо, маркуємо й передаємо перевізнику. Допомагаємо з документами для доставки за кордон.',
      en: 'We pack, label and hand over to the carrier, and help with paperwork for shipping abroad.',
    },
    includes: {
      uk: ['Індивідуальне пакування', 'Маркування коробів', 'Документи для експорту', 'Доставка по світу'],
      en: ['Individual packing', 'Box marking', 'Export paperwork', 'Worldwide shipping'],
    },
    image: '/images/fig-box.webp',
    figTitle: 'PACKING',
  },
  {
    slug: 'express',
    title: { uk: 'Експрес', en: 'Express' },
    text: {
      uk: 'Термінові тиражі з готових моделей: нанесення на базові речі за кілька днів.',
      en: 'Urgent runs on ready-made blanks: printing on base pieces within a few days.',
    },
    includes: {
      uk: ['Готові базові моделі', 'Нанесення за 3–5 днів', 'Малі тиражі', 'Самовивіз або доставка'],
      en: ['Ready-made blanks', 'Printing in 3–5 days', 'Small runs', 'Pickup or delivery'],
    },
    image: '/images/fig-press.webp',
    figTitle: 'HEAT PRESS',
  },
];

export type Category = { slug: string; title: L; count: number; image: string };

export const categories: Category[] = [
  { slug: 't-shirts', title: { uk: 'Футболки', en: 'T-shirts' }, count: 12, image: '/images/cat-tshirts.webp' },
  { slug: 'hoodies', title: { uk: 'Худі', en: 'Hoodies' }, count: 9, image: '/images/cat-hoodies.webp' },
  { slug: 'sweatshirts', title: { uk: 'Світшоти', en: 'Sweatshirts' }, count: 6, image: '/images/cat-sweatshirts.webp' },
  { slug: 'outerwear', title: { uk: 'Верхній одяг', en: 'Outerwear' }, count: 5, image: '/images/cat-outerwear.webp' },
  { slug: 'headwear', title: { uk: 'Головні убори', en: 'Headwear' }, count: 7, image: '/images/cat-headwear.webp' },
  { slug: 'bags', title: { uk: 'Сумки', en: 'Bags' }, count: 4, image: '/images/cat-bags.webp' },
  { slug: 'accessories', title: { uk: 'Аксесуари', en: 'Accessories' }, count: 10, image: '/images/cat-accessories.webp' },
  { slug: 'packaging', title: { uk: 'Пакування', en: 'Packaging' }, count: 6, image: '/images/cat-packaging.webp' },
];

export type Step = { title: L; text: L; image: string };

export const processSteps: Step[] = [
  {
    title: { uk: 'Бриф та ідея', en: 'Brief & idea' },
    text: {
      uk: 'Слухаємо, ставимо питання й узгоджуємо цілі, кількість, бюджет і терміни.',
      en: 'We listen, ask questions and agree on goals, quantities, budget and timing.',
    },
    image: '/images/process-01.webp',
  },
  {
    title: { uk: 'Дизайн і техпак', en: 'Design & tech pack' },
    text: {
      uk: 'Концепт, принти, лекала й чітка специфікація для виробництва.',
      en: 'Concept, prints, patterns and a clear specification for production.',
    },
    image: '/images/process-02.webp',
  },
  {
    title: { uk: 'Зразок', en: 'Sample' },
    text: {
      uk: 'Фізичний зразок, який ви погоджуєте до запуску тиражу.',
      en: 'A physical sample you approve before the batch starts.',
    },
    image: '/images/process-03.webp',
  },
  {
    title: { uk: 'Виробництво', en: 'Production' },
    text: {
      uk: 'Крій, пошив, нанесення й обробка в нашому цеху.',
      en: 'Cutting, sewing, printing and finishing in our workshop.',
    },
    image: '/images/process-04.webp',
  },
  {
    title: { uk: 'Якість і доставка', en: 'Quality & delivery' },
    text: {
      uk: 'Кожну річ перевіряємо, пакуємо й передаємо перевізнику.',
      en: 'Every piece is checked, packed and handed to the carrier.',
    },
    image: '/images/process-05.webp',
  },
];

export type Product = { slug: string; title: L; meta: L; image: string };

export type Collection = {
  slug: string;
  title: L;
  text: L;
  image: string;
  products: Product[];
};

export const collections: Collection[] = [
  {
    slug: 'new-year-essentials',
    title: { uk: 'Новорічна база', en: 'New year essentials' },
    text: {
      uk: 'Худі, шапки й подарункові бокси, які команда справді носитиме — брендуємо у ваших кольорах.',
      en: 'Hoodies, beanies and gift boxes your team will actually wear — ready to brand in your colours.',
    },
    image: '/images/collection-newyear.webp',
    products: [
      { slug: 'oversized-tee', title: { uk: 'Оверсайз футболка', en: 'Oversized tee' }, meta: { uk: 'бавовна · 240 г/м²', en: 'cotton · 240 gsm' }, image: '/images/product-tee.webp' },
      { slug: 'knit-beanie', title: { uk: 'Вʼязана шапка', en: 'Knit beanie' }, meta: { uk: 'акрил · 1×1 рібана', en: 'acrylic · 1×1 rib' }, image: '/images/product-beanie.webp' },
      { slug: 'gift-box', title: { uk: 'Подарунковий бокс', en: 'Gift box' }, meta: { uk: 'картон · друк', en: 'cardboard · print' }, image: '/images/product-giftset.webp' },
      { slug: 'zip-hoodie', title: { uk: 'Худі на блискавці', en: 'Zip hoodie' }, meta: { uk: 'бавовна · 480 г/м²', en: 'cotton · 480 gsm' }, image: '/images/product-zip.webp' },
    ],
  },
];

export const numbers: { value: string; caption: L }[] = [
  { value: '2018', caption: { uk: 'рік, коли ми почали в Одесі', en: 'year we started in Odesa' } },
  { value: '300+', caption: { uk: 'завершених проєктів', en: 'projects delivered' } },
  { value: '12', caption: { uk: 'технологій виробництва', en: 'production technologies' } },
];

export type CaseItem = { slug: string; client: string; project: L; category: L; year: number; image: string };

export const cases: CaseItem[] = [
  { slug: 'team-merch-drop', client: 'Client name', project: { uk: 'Командний мерч-дроп', en: 'Team merch drop' }, category: { uk: 'Одяг', en: 'Apparel' }, year: 2026, image: '/images/case-preview-01.webp' },
  { slug: 'event-kit', client: 'Client name', project: { uk: 'Набір для події', en: 'Event kit' }, category: { uk: 'Аксесуари', en: 'Accessories' }, year: 2025, image: '/images/process-02.webp' },
  { slug: 'charity-run-tees', client: 'Client name', project: { uk: 'Футболки для благодійного забігу', en: 'Charity run tees' }, category: { uk: 'Одяг', en: 'Apparel' }, year: 2025, image: '/images/cat-tshirts.webp' },
  { slug: 'affiliate-conference-merch', client: 'Client name', project: { uk: 'Мерч для афілейт-конференції', en: 'Affiliate conference merch' }, category: { uk: 'Одяг, пакування', en: 'Apparel, packaging' }, year: 2024, image: '/images/cat-packaging.webp' },
  { slug: 'uniform-capsule', client: 'Client name', project: { uk: 'Капсула уніформи', en: 'Uniform capsule' }, category: { uk: 'Верхній одяг', en: 'Outerwear' }, year: 2024, image: '/images/cat-outerwear.webp' },
];

export type Review = { quote: L; name: string; role: L; company: string; image: string; caseSlug?: string };

const quote: L = {
  uk: '«Вони перетворили сиру ідею на повноцінний мерч-дроп за пʼять тижнів. Якість здивувала навіть наших найприскіпливіших дизайнерів — команда досі це носить.»',
  en: '“They turned a rough idea into a full merch drop in five weeks. The quality surprised even our most picky designers — the team still wears it.”',
};

export const reviews: Review[] = [
  { quote, name: 'Name Surname', role: { uk: 'Head of brand, Company', en: 'Head of brand, Company' }, company: 'Company', image: '/images/review-01.webp', caseSlug: 'team-merch-drop' },
  { quote, name: 'Name Surname', role: { uk: 'Head of brand, Company', en: 'Head of brand, Company' }, company: 'Company', image: '/images/review-02.webp', caseSlug: 'event-kit' },
  { quote, name: 'Name Surname', role: { uk: 'Head of brand, Company', en: 'Head of brand, Company' }, company: 'Company', image: '/images/process-01.webp', caseSlug: 'charity-run-tees' },
];

export const clients: string[] = ['Client 01', 'Client 02', 'Client 03', 'Client 04', 'Client 05', 'Client 06'];

export type Faq = { question: L; answer: L };

export const faq: Faq[] = [
  {
    question: { uk: 'Скільки це коштує?', en: 'How much does it cost?' },
    answer: {
      uk: 'Ціна залежить від виробу, тканини, кількості, нанесень і пакування. Надішліть деталі в Telegram або WhatsApp — ми повернемося з розрахунком.',
      en: 'The price depends on the item, fabric, quantity, prints and packaging. Send us the details in Telegram or WhatsApp and we will come back with an estimate.',
    },
  },
  {
    question: { uk: 'Які терміни?', en: 'What are the lead times?' },
    answer: {
      uk: 'Зазвичай 3–5 тижнів від погодження зразка. Експрес-нанесення на готові моделі — від 3 днів.',
      en: 'Usually 3–5 weeks from sample approval. Express printing on ready-made blanks starts at 3 days.',
    },
  },
  {
    question: { uk: 'Чи можна спершу зробити зразок?', en: 'Can you make a sample first?' },
    answer: {
      uk: 'Так. Шиємо фізичний зразок, і тираж запускаємо лише після вашого погодження.',
      en: 'Yes. We make a physical sample and start the batch only after you approve it.',
    },
  },
  {
    question: { uk: 'Чи працюєте з нашими лекалами?', en: 'Can you work with our patterns?' },
    answer: {
      uk: 'Так, працюємо з вашими лекалами й техпаками або робимо їх з нуля.',
      en: 'Yes, we work with your patterns and tech packs or create them from scratch.',
    },
  },
  {
    question: { uk: 'Чи відправляєте за кордон?', en: 'Do you ship abroad?' },
    answer: {
      uk: 'Так, відправляємо по всьому світу й допомагаємо з документами.',
      en: 'Yes, we ship worldwide and help with the paperwork.',
    },
  },
  {
    question: { uk: 'Який мінімальний тираж?', en: 'What is the minimum order?' },
    answer: {
      uk: 'Залежить від виробу й технології — зазвичай від 30 одиниць на модель.',
      en: 'It depends on the item and technique — usually from 30 pieces per style.',
    },
  },
];
