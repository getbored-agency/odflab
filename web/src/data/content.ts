/* =========================================================
   Global copy + home page + seed collections (EN / UA / RU).
   Page-specific copy lives in ./pages/*.ts.
   Collections are fetched from Sanity when it has content;
   these seeds are the fallback and the source for `npm run seed`.
   ========================================================= */
import { isCatalogPath } from './flags';
import type { Locale } from '../lib/i18n';

export type L<T = string> = Record<Locale, T>;

/* ---------- Site settings (replaced by Sanity siteSettings) ---------- */
export const site = {
  name: 'ODF Lab',
  telegram: 'https://t.me/odflab',
  whatsapp: 'https://wa.me/000000000000',
  email: 'hello@odf-lab.com',
  phone: '+48 000 000 000',
  since: 2018,
};

/* ---------- Navigation ---------- */
const allNav: { href: string; label: L }[] = [
  { href: '/', label: { en: 'Home', uk: 'Головна', ru: 'Главная' } },
  { href: '/catalog', label: { en: 'Catalog', uk: 'Каталог', ru: 'Каталог' } },
  { href: '/services', label: { en: 'Services', uk: 'Послуги', ru: 'Услуги' } },
  { href: '/cases', label: { en: 'Cases', uk: 'Кейси', ru: 'Кейсы' } },
  { href: '/blog', label: { en: 'Blog', uk: 'Блог', ru: 'Блог' } },
  { href: '/about', label: { en: 'About', uk: 'Про нас', ru: 'О нас' } },
];

const allFooterNav: { href: string; label: L }[] = [
  { href: '/catalog', label: { en: 'Catalog', uk: 'Каталог', ru: 'Каталог' } },
  { href: '/collections', label: { en: 'Collections', uk: 'Колекції', ru: 'Коллекции' } },
  { href: '/services', label: { en: 'Services', uk: 'Послуги', ru: 'Услуги' } },
  { href: '/cases', label: { en: 'Cases', uk: 'Кейси', ru: 'Кейсы' } },
  { href: '/blog', label: { en: 'Blog', uk: 'Блог', ru: 'Блог' } },
  { href: '/about', label: { en: 'About', uk: 'Про нас', ru: 'О нас' } },
  { href: '/agencies', label: { en: 'For agencies', uk: 'Агенціям', ru: 'Агентствам' } },
  { href: '/contact', label: { en: 'Contact', uk: 'Контакти', ru: 'Контакты' } },
];

// links into a closed catalog are left out (see data/flags.ts)
export const nav = allNav.filter((item) => !isCatalogPath(item.href));
export const footerNav = allFooterNav.filter((item) => !isCatalogPath(item.href));

export const legalNav: { href: string; label: L }[] = [
  { href: '/docs#terms', label: { en: 'Terms & conditions', uk: 'Умови та положення', ru: 'Условия и положения' } },
  { href: '/docs#privacy', label: { en: 'Privacy policy', uk: 'Політика конфіденційності', ru: 'Политика конфиденциальности' } },
  { href: '/docs#cooperation', label: { en: 'Cooperation terms', uk: 'Умови співпраці', ru: 'Условия сотрудничества' } },
  { href: '/docs#quality', label: { en: 'Quality policy', uk: 'Політика якості', ru: 'Политика качества' } },
];

/* ---------- Global UI strings ---------- */
export const ui = {
  telegram: { en: 'Telegram', uk: 'Telegram', ru: 'Telegram' },
  whatsapp: { en: 'WhatsApp', uk: 'WhatsApp', ru: 'WhatsApp' },
  menu: { en: 'Menu', uk: 'Меню', ru: 'Меню' },
  close: { en: 'Close', uk: 'Закрити', ru: 'Закрыть' },
  home: { en: 'Home', uk: 'Головна', ru: 'Главная' },
  prev: { en: 'Previous', uk: 'Попередній', ru: 'Предыдущий' },
  next: { en: 'Next', uk: 'Наступний', ru: 'Следующий' },
  models: { en: 'models', uk: 'моделей', ru: 'моделей' },
  language: { en: 'Language', uk: 'Мова', ru: 'Язык' },
  all: { en: 'All', uk: 'Усі', ru: 'Все' },
  readMore: { en: 'Read more', uk: 'Читати', ru: 'Читать' },
  viewAll: { en: 'View all', uk: 'Дивитись усі', ru: 'Смотреть все' },
  back: { en: 'Back', uk: 'Назад', ru: 'Назад' },
  min: { en: 'min read', uk: 'хв читання', ru: 'мин чтения' },
  footer: {
    label: { en: '(12) start a project', uk: '(12) почати проєкт', ru: '(12) начать проект' },
    title: { en: 'Have an idea?\nLet’s make it', uk: 'Є ідея?\nЗробімо її', ru: 'Есть идея?\nСделаем её' },
    text: {
      en: 'Write us in Telegram or WhatsApp — we answer fast and estimate the cost within a day.',
      uk: 'Напишіть нам у Telegram або WhatsApp — відповідаємо швидко й рахуємо вартість протягом дня.',
      ru: 'Напишите нам в Telegram или WhatsApp — отвечаем быстро и считаем стоимость в течение дня.',
    },
    tagline: {
      en: 'Made to be distinct.\nMade to be worn.',
      uk: 'Зроблено, щоб вирізнятись.\nЗроблено, щоб носити.',
      ru: 'Сделано, чтобы выделяться.\nСделано, чтобы носить.',
    },
    navigation: { en: 'Navigation', uk: 'Навігація', ru: 'Навигация' },
    contact: { en: 'Contact', uk: 'Контакти', ru: 'Контакты' },
    legal: { en: 'Legal', uk: 'Документи', ru: 'Документы' },
    copyright: { en: 'odf lab — odesa design & factory lab', uk: 'odf lab — odesa design & factory lab', ru: 'odf lab — odesa design & factory lab' },
    backToTop: { en: 'back to top ↑', uk: 'нагору ↑', ru: 'наверх ↑' },
  },
};

/* ---------- Home page ---------- */
export const home = {
  meta: {
    title: { en: 'ODF Lab — merch design & production', uk: 'ODF Lab — дизайн і виробництво мерчу', ru: 'ODF Lab — дизайн и производство мерча' },
    description: {
      en: 'We design and produce clothing and merch for communities, brands and events. From the first sketch to the box at your door.',
      uk: 'Проєктуємо й виробляємо одяг і мерч для спільнот, брендів і подій. Від першого ескізу до коробки біля ваших дверей.',
      ru: 'Проектируем и производим одежду и мерч для сообществ, брендов и событий. От первого эскиза до коробки у вашей двери.',
    },
  },
  hero: {
    description: {
      en: 'Designing and producing clothing and merch for communities. Pieces that set people apart and bring them closer to their own.',
      uk: 'Проєктуємо й виробляємо одяг і мерч для спільнот. Речі, що вирізняють людей і роблять їх ближчими до своїх.',
      ru: 'Проектируем и производим одежду и мерч для сообществ. Вещи, которые выделяют людей и делают их ближе к своим.',
    },
    cta: { en: 'Discover catalog', uk: 'Дивитись каталог', ru: 'Смотреть каталог' },
    ctaClosed: { en: 'Our services', uk: 'Наші послуги', ru: 'Наши услуги' }, // while the catalog is closed
    title: { en: 'Made to be worn', uk: 'Зроблено, щоб носити', ru: 'Сделано, чтобы носить' },
    since: { en: 'since 2018', uk: 'з 2018', ru: 'с 2018' },
  },
  manifesto: {
    label: { en: '(about ODF Lab)', uk: '(про ODF Lab)', ru: '(об ODF Lab)' },
    statement: {
      en: 'We design and produce merch people actually keep — from the first sketch to the box at your door, under one roof in Odesa.',
      uk: 'Ми проєктуємо й виробляємо мерч, який люди справді залишають собі — від першого ескізу до коробки біля дверей, під одним дахом в Одесі.',
      ru: 'Мы проектируем и производим мерч, который люди действительно оставляют себе — от первого эскиза до коробки у двери, под одной крышей в Одессе.',
    },
    cta: { en: 'About us', uk: 'Про нас', ru: 'О нас' },
    note: { en: 'Since 2018 · 300+ projects', uk: 'З 2018 · 300+ проєктів', ru: 'С 2018 · 300+ проектов' },
    clients: { en: 'Trusted by', uk: 'Нам довіряють', ru: 'Нам доверяют' },
  },
  services: {
    label: { en: '(what we do)', uk: '(що ми робимо)', ru: '(что мы делаем)' },
    title: { en: 'Services', uk: 'Послуги', ru: 'Услуги' },
    includes: { en: 'Includes', uk: 'Включає', ru: 'Включает' },
    cta: { en: 'Learn more', uk: 'Детальніше', ru: 'Подробнее' },
  },
  pause: {
    label: { en: '(IMG. 05) Our workshop, Odesa', uk: '(IMG. 05) Наш цех, Одеса', ru: '(IMG. 05) Наш цех, Одесса' },
    text: {
      en: 'Every piece passes through the same hands, the same tables and the same quality check.',
      uk: 'Кожна річ проходить через ті самі руки, ті самі столи й ту саму перевірку якості.',
      ru: 'Каждая вещь проходит через те же руки, те же столы и ту же проверку качества.',
    },
  },
  catalog: {
    label: { en: '(04) catalog', uk: '(04) каталог', ru: '(04) каталог' },
    title: { en: 'What we produce', uk: 'Що ми виробляємо', ru: 'Что мы производим' },
    cta: { en: 'View full catalog', uk: 'Весь каталог', ru: 'Весь каталог' },
  },
  process: {
    label: { en: '(process)', uk: '(процес)', ru: '(процесс)' },
    title: { en: 'How we work', uk: 'Як ми працюємо', ru: 'Как мы работаем' },
  },
  collection: {
    label: { en: '(05) collections', uk: '(05) колекції', ru: '(05) коллекции' },
    title: { en: 'Ready-made ideas', uk: 'Готові ідеї', ru: 'Готовые идеи' },
    cta: { en: 'View collection', uk: 'Дивитись колекцію', ru: 'Смотреть коллекцию' },
    all: { en: 'All collections', uk: 'Усі колекції', ru: 'Все коллекции' },
    overline: { en: 'collection', uk: 'колекція', ru: 'коллекция' },
  },
  numbers: {
    label: { en: '(07) in numbers', uk: '(07) у цифрах', ru: '(07) в цифрах' },
    title: { en: 'Why teams come back', uk: 'Чому команди повертаються', ru: 'Почему команды возвращаются' },
  },
  cases: {
    label: { en: '(06) cases', uk: '(06) кейси', ru: '(06) кейсы' },
    title: { en: 'Selected work', uk: 'Вибрані роботи', ru: 'Избранные работы' },
    head: {
      client: { en: 'Client', uk: 'Клієнт', ru: 'Клиент' },
      project: { en: 'Project', uk: 'Проєкт', ru: 'Проект' },
      category: { en: 'Category', uk: 'Категорія', ru: 'Категория' },
      year: { en: 'Year', uk: 'Рік', ru: 'Год' },
    },
    cta: { en: 'All cases', uk: 'Усі кейси', ru: 'Все кейсы' },
  },
  reviews: {
    label: { en: '(10) reviews', uk: '(10) відгуки', ru: '(10) отзывы' },
    title: { en: 'What clients say', uk: 'Що кажуть клієнти', ru: 'Что говорят клиенты' },
    cta: { en: 'View case', uk: 'Дивитись кейс', ru: 'Смотреть кейс' },
  },
  faq: {
    label: { en: '(11) faq', uk: '(11) faq', ru: '(11) faq' },
    title: { en: 'Questions', uk: 'Питання', ru: 'Вопросы' },
    cta: { en: 'All questions', uk: 'Усі питання', ru: 'Все вопросы' },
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
    title: { en: 'Design', uk: 'Дизайн', ru: 'Дизайн' },
    text: {
      en: 'We turn an idea into something people want to wear: concept, prints and graphics, patterns and a tech pack your factory understands.',
      uk: 'Перетворюємо ідею на річ, яку хочеться носити: концепт, принти й графіка, лекала і техпак, зрозумілий будь-якому виробництву.',
      ru: 'Превращаем идею в вещь, которую хочется носить: концепт, принты и графика, лекала и техпак, понятный любому производству.',
    },
    includes: {
      en: ['Concept & moodboard', 'Prints & graphics', 'Embroidery files', 'Patterns & tech pack'],
      uk: ['Концепт і мудборд', 'Принти й графіка', 'Файли для вишивки', 'Лекала і техпак'],
      ru: ['Концепт и мудборд', 'Принты и графика', 'Файлы для вышивки', 'Лекала и техпак'],
    },
    image: 'fig-flat',
    figTitle: 'TECH FLAT',
  },
  {
    slug: 'production',
    title: { en: 'Production', uk: 'Виробництво', ru: 'Производство' },
    text: {
      en: 'Cutting, sewing, printing and finishing in our own workshop. We control every step and keep the deadlines.',
      uk: 'Крій, пошив, нанесення й обробка у власному цеху. Контролюємо кожен етап і тримаємо терміни.',
      ru: 'Крой, пошив, нанесение и обработка в собственном цеху. Контролируем каждый этап и держим сроки.',
    },
    includes: {
      en: ['Cutting & sewing', 'Screen print, DTF, embroidery', 'Labels & trims', 'Quality control'],
      uk: ['Крій і пошив', 'Шовкографія, DTF, вишивка', 'Бірки й фурнітура', 'Контроль якості'],
      ru: ['Крой и пошив', 'Шелкография, DTF, вышивка', 'Бирки и фурнитура', 'Контроль качества'],
    },
    image: 'eq-sewing',
    figTitle: 'SEWING',
  },
  {
    slug: 'delivery',
    title: { en: 'Delivery support', uk: 'Доставка', ru: 'Доставка' },
    text: {
      en: 'We pack, label and hand over to the carrier, and help with paperwork for shipping abroad.',
      uk: 'Пакуємо, маркуємо й передаємо перевізнику. Допомагаємо з документами для доставки за кордон.',
      ru: 'Упаковываем, маркируем и передаём перевозчику. Помогаем с документами для доставки за границу.',
    },
    includes: {
      en: ['Individual packing', 'Box marking', 'Export paperwork', 'Worldwide shipping'],
      uk: ['Індивідуальне пакування', 'Маркування коробів', 'Документи для експорту', 'Доставка по світу'],
      ru: ['Индивидуальная упаковка', 'Маркировка коробов', 'Документы для экспорта', 'Доставка по миру'],
    },
    image: 'eq-box',
    figTitle: 'PACKING',
  },
  {
    slug: 'express',
    title: { en: 'Express', uk: 'Експрес', ru: 'Экспресс' },
    text: {
      en: 'Urgent runs on ready-made blanks: printing on base pieces within a few days.',
      uk: 'Термінові тиражі з готових моделей: нанесення на базові речі за кілька днів.',
      ru: 'Срочные тиражи из готовых моделей: нанесение на базовые вещи за несколько дней.',
    },
    includes: {
      en: ['Ready-made blanks', 'Printing in 3–5 days', 'Small runs', 'Pickup or delivery'],
      uk: ['Готові базові моделі', 'Нанесення за 3–5 днів', 'Малі тиражі', 'Самовивіз або доставка'],
      ru: ['Готовые базовые модели', 'Нанесение за 3–5 дней', 'Малые тиражи', 'Самовывоз или доставка'],
    },
    image: 'eq-press',
    figTitle: 'HEAT PRESS',
  },
];

export type Category = { slug: string; title: L; count: number; image: string; description?: L };

export const categories: Category[] = [
  { slug: 't-shirts', title: { en: 'T-shirts', uk: 'Футболки', ru: 'Футболки' }, count: 12, image: '/images/cat-tshirts.webp' },
  { slug: 'hoodies', title: { en: 'Hoodies', uk: 'Худі', ru: 'Худи' }, count: 9, image: '/images/cat-hoodies.webp' },
  { slug: 'sweatshirts', title: { en: 'Sweatshirts', uk: 'Світшоти', ru: 'Свитшоты' }, count: 6, image: '/images/cat-sweatshirts.webp' },
  { slug: 'outerwear', title: { en: 'Outerwear', uk: 'Верхній одяг', ru: 'Верхняя одежда' }, count: 5, image: '/images/cat-outerwear.webp' },
  { slug: 'headwear', title: { en: 'Headwear', uk: 'Головні убори', ru: 'Головные уборы' }, count: 7, image: '/images/cat-headwear.webp' },
  { slug: 'bags', title: { en: 'Bags', uk: 'Сумки', ru: 'Сумки' }, count: 4, image: '/images/cat-bags.webp' },
  { slug: 'accessories', title: { en: 'Accessories', uk: 'Аксесуари', ru: 'Аксессуары' }, count: 10, image: '/images/cat-accessories.webp' },
  { slug: 'packaging', title: { en: 'Packaging', uk: 'Пакування', ru: 'Упаковка' }, count: 6, image: '/images/cat-packaging.webp' },
];

export type Step = { title: L; text: L; image: string };

export const processSteps: Step[] = [
  {
    title: { en: 'Brief & idea', uk: 'Бриф та ідея', ru: 'Бриф и идея' },
    text: {
      en: 'We listen, ask questions and agree on goals, quantities, budget and timing.',
      uk: 'Слухаємо, ставимо питання й узгоджуємо цілі, кількість, бюджет і терміни.',
      ru: 'Слушаем, задаём вопросы и согласовываем цели, количество, бюджет и сроки.',
    },
    image: '/images/photo-design.webp',
  },
  {
    title: { en: 'Design & tech pack', uk: 'Дизайн і техпак', ru: 'Дизайн и техпак' },
    text: {
      en: 'Concept, prints, patterns and a clear specification for production.',
      uk: 'Концепт, принти, лекала й чітка специфікація для виробництва.',
      ru: 'Концепт, принты, лекала и чёткая спецификация для производства.',
    },
    image: '/images/process-02.webp',
  },
  {
    title: { en: 'Sample', uk: 'Зразок', ru: 'Образец' },
    text: {
      en: 'A physical sample you approve before the batch starts.',
      uk: 'Фізичний зразок, який ви погоджуєте до запуску тиражу.',
      ru: 'Физический образец, который вы утверждаете до запуска тиража.',
    },
    image: '/images/photo-label.webp',
  },
  {
    title: { en: 'Production', uk: 'Виробництво', ru: 'Производство' },
    text: {
      en: 'Cutting, sewing, printing and finishing in our workshop.',
      uk: 'Крій, пошив, нанесення й обробка в нашому цеху.',
      ru: 'Крой, пошив, нанесение и обработка в нашем цеху.',
    },
    image: '/images/photo-sewing.webp',
  },
  {
    title: { en: 'Quality & delivery', uk: 'Якість і доставка', ru: 'Качество и доставка' },
    text: {
      en: 'Every piece is checked, packed and handed to the carrier.',
      uk: 'Кожну річ перевіряємо, пакуємо й передаємо перевізнику.',
      ru: 'Каждую вещь проверяем, упаковываем и передаём перевозчику.',
    },
    image: '/images/photo-delivery.webp',
  },
];

export type Product = { slug: string; title: L; meta: L; image: string; category?: string };

export type Collection = {
  slug: string;
  title: L;
  text: L;
  image: string;
  products: Product[];
};

export const products: Product[] = [
  { slug: 'oversized-tee', category: 't-shirts', title: { en: 'Oversized tee', uk: 'Оверсайз футболка', ru: 'Оверсайз футболка' }, meta: { en: 'cotton · 240 gsm', uk: 'бавовна · 240 г/м²', ru: 'хлопок · 240 г/м²' }, image: '/images/product-tee.webp' },
  { slug: 'knit-beanie', category: 'headwear', title: { en: 'Knit beanie', uk: 'Вʼязана шапка', ru: 'Вязаная шапка' }, meta: { en: 'acrylic · 1×1 rib', uk: 'акрил · 1×1 рібана', ru: 'акрил · 1×1 рибана' }, image: '/images/product-beanie.webp' },
  { slug: 'gift-box', category: 'packaging', title: { en: 'Gift box', uk: 'Подарунковий бокс', ru: 'Подарочный бокс' }, meta: { en: 'cardboard · print', uk: 'картон · друк', ru: 'картон · печать' }, image: '/images/product-giftset.webp' },
  { slug: 'zip-hoodie', category: 'hoodies', title: { en: 'Zip hoodie', uk: 'Худі на блискавці', ru: 'Худи на молнии' }, meta: { en: 'cotton · 480 gsm', uk: 'бавовна · 480 г/м²', ru: 'хлопок · 480 г/м²' }, image: '/images/product-zip.webp' },
];

export const collections: Collection[] = [
  {
    slug: 'new-year-essentials',
    title: { en: 'New year essentials', uk: 'Новорічна база', ru: 'Новогодняя база' },
    text: {
      en: 'Hoodies, beanies and gift boxes your team will actually wear — ready to brand in your colours.',
      uk: 'Худі, шапки й подарункові бокси, які команда справді носитиме — брендуємо у ваших кольорах.',
      ru: 'Худи, шапки и подарочные боксы, которые команда действительно будет носить — брендируем в ваших цветах.',
    },
    image: '/images/collection-newyear.webp',
    products,
  },
];

export const numbers: { value: string; caption: L }[] = [
  { value: '2018', caption: { en: 'year we started in Odesa', uk: 'рік, коли ми почали в Одесі', ru: 'год, когда мы начали в Одессе' } },
  { value: '300+', caption: { en: 'projects delivered', uk: 'завершених проєктів', ru: 'завершённых проектов' } },
  { value: '12', caption: { en: 'production technologies', uk: 'технологій виробництва', ru: 'технологий производства' } },
];

export type CaseItem = { slug: string; client: string; project: L; category: L; tags: string[]; year: number; image: string; summary?: L };

export const cases: CaseItem[] = [
  { slug: 'community-drop', client: 'Running community', project: { en: 'Community drop', uk: 'Дроп для спільноти', ru: 'Дроп для сообщества' }, category: { en: 'Apparel', uk: 'Одяг', ru: 'Одежда' }, tags: ['communities'], year: 2026, image: '/images/photo-team.webp', summary: { en: 'Apparel drop for a running community: 600 pieces, 4 models, 3 weeks.', uk: 'Дроп одягу для бігової спільноти: 600 речей, 4 моделі, 3 тижні.', ru: 'Дроп одежды для бегового сообщества: 600 вещей, 4 модели, 3 недели.' } },
  { slug: 'new-year-boxes', client: 'IT company', project: { en: 'New year boxes', uk: 'Новорічні бокси', ru: 'Новогодние боксы' }, category: { en: 'Gifts', uk: 'Подарунки', ru: 'Подарки' }, tags: ['brands', 'gifts', 'packaging'], year: 2025, image: '/images/photo-gift.webp', summary: { en: 'Gift boxes for 120 employees in five cities, packed per person.', uk: 'Подарункові бокси для 120 співробітників у пʼяти містах, запаковані персонально.', ru: 'Подарочные боксы для 120 сотрудников в пяти городах, упакованные персонально.' } },
  { slug: 'event-merch', client: 'Tech conference', project: { en: 'Event merch', uk: 'Мерч для події', ru: 'Мерч для события' }, category: { en: 'Print', uk: 'Друк', ru: 'Печать' }, tags: ['events'], year: 2025, image: '/images/photo-print.webp', summary: { en: 'Staff tees, totes and speaker kits for a 3 000-guest conference.', uk: 'Футболки для команди, шопери й набори спікерів для конференції на 3 000 гостей.', ru: 'Футболки для команды, шоперы и наборы спикеров для конференции на 3 000 гостей.' } },
  { slug: 'team-uniform', client: 'Coffee chain', project: { en: 'Team uniform', uk: 'Уніформа для команди', ru: 'Униформа для команды' }, category: { en: 'Production', uk: 'Виробництво', ru: 'Производство' }, tags: ['brands'], year: 2025, image: '/images/photo-sewing.webp', summary: { en: 'Aprons, overshirts and caps for 14 coffee shops.', uk: 'Фартухи, овершорти й кепки для 14 кавʼярень.', ru: 'Фартуки, овершоты и кепки для 14 кофеен.' } },
  { slug: 'capsule-design', client: 'Music festival', project: { en: 'Capsule design', uk: 'Дизайн капсули', ru: 'Дизайн капсулы' }, category: { en: 'Design', uk: 'Дизайн', ru: 'Дизайн' }, tags: ['events', 'communities'], year: 2024, image: '/images/photo-design.webp', summary: { en: 'A 6-piece festival capsule from moodboard to tech packs.', uk: 'Фестивальна капсула з 6 речей — від мудборду до техпаків.', ru: 'Фестивальная капсула из 6 вещей — от мудборда до техпаков.' } },
  { slug: 'onboarding-kit', client: 'Fintech startup', project: { en: 'Onboarding kit', uk: 'Онбординг-набір', ru: 'Онбординг-набор' }, category: { en: 'Packaging', uk: 'Пакування', ru: 'Упаковка' }, tags: ['brands', 'packaging', 'gifts'], year: 2024, image: '/images/coll-onboard.webp', summary: { en: 'Welcome box with hoodie, tee, socks and notebook for every new hire.', uk: 'Welcome-бокс із худі, футболкою, шкарпетками й блокнотом для кожного новачка.', ru: 'Welcome-бокс с худи, футболкой, носками и блокнотом для каждого новичка.' } },
];

export type Review = { quote: L; name: string; role: L; company: string; image: string; caseSlug?: string };

const quote: L = {
  en: '“They turned a rough idea into a full merch drop in five weeks. The quality surprised even our most picky designers — the team still wears it.”',
  uk: '«Вони перетворили сиру ідею на повноцінний мерч-дроп за пʼять тижнів. Якість здивувала навіть наших найприскіпливіших дизайнерів — команда досі це носить.»',
  ru: '«Они превратили сырую идею в полноценный мерч-дроп за пять недель. Качество удивило даже наших самых придирчивых дизайнеров — команда до сих пор это носит.»',
};
const role: L = { en: 'Head of brand, Company', uk: 'Head of brand, Company', ru: 'Head of brand, Company' };

export const reviews: Review[] = [
  { quote, name: 'Name Surname', role, company: 'Company', image: '/images/review-01.webp', caseSlug: 'community-drop' },
  { quote, name: 'Name Surname', role, company: 'Company', image: '/images/review-02.webp', caseSlug: 'new-year-boxes' },
  { quote, name: 'Name Surname', role, company: 'Company', image: '/images/photo-street.webp', caseSlug: 'event-merch' },
];

export const clients: string[] = ['Client 01', 'Client 02', 'Client 03', 'Client 04', 'Client 05', 'Client 06'];

export type Faq = { question: L; answer: L };

export const faq: Faq[] = [
  {
    question: { en: 'How much does it cost?', uk: 'Скільки це коштує?', ru: 'Сколько это стоит?' },
    answer: {
      en: 'The price depends on the item, fabric, quantity, prints and packaging. Send us the details in Telegram or WhatsApp and we will come back with an estimate.',
      uk: 'Ціна залежить від виробу, тканини, кількості, нанесень і пакування. Надішліть деталі в Telegram або WhatsApp — ми повернемося з розрахунком.',
      ru: 'Цена зависит от изделия, ткани, количества, нанесений и упаковки. Пришлите детали в Telegram или WhatsApp — мы вернёмся с расчётом.',
    },
  },
  {
    question: { en: 'What are the lead times?', uk: 'Які терміни?', ru: 'Какие сроки?' },
    answer: {
      en: 'Usually 3–5 weeks from sample approval. Express printing on ready-made blanks starts at 3 days.',
      uk: 'Зазвичай 3–5 тижнів від погодження зразка. Експрес-нанесення на готові моделі — від 3 днів.',
      ru: 'Обычно 3–5 недель с момента утверждения образца. Экспресс-нанесение на готовые модели — от 3 дней.',
    },
  },
  {
    question: { en: 'Can you make a sample first?', uk: 'Чи можна спершу зробити зразок?', ru: 'Можно сначала сделать образец?' },
    answer: {
      en: 'Yes. We make a physical sample and start the batch only after you approve it.',
      uk: 'Так. Шиємо фізичний зразок, і тираж запускаємо лише після вашого погодження.',
      ru: 'Да. Шьём физический образец и запускаем тираж только после вашего утверждения.',
    },
  },
  {
    question: { en: 'Can you work with our patterns?', uk: 'Чи працюєте з нашими лекалами?', ru: 'Работаете с нашими лекалами?' },
    answer: {
      en: 'Yes, we work with your patterns and tech packs or create them from scratch.',
      uk: 'Так, працюємо з вашими лекалами й техпаками або робимо їх з нуля.',
      ru: 'Да, работаем с вашими лекалами и техпаками или делаем их с нуля.',
    },
  },
  {
    question: { en: 'Do you ship abroad?', uk: 'Чи відправляєте за кордон?', ru: 'Отправляете за границу?' },
    answer: {
      en: 'Yes, we ship worldwide and help with the paperwork.',
      uk: 'Так, відправляємо по всьому світу й допомагаємо з документами.',
      ru: 'Да, отправляем по всему миру и помогаем с документами.',
    },
  },
  {
    question: { en: 'What is the minimum order?', uk: 'Який мінімальний тираж?', ru: 'Какой минимальный тираж?' },
    answer: {
      en: 'It depends on the item and technique — usually from 30 pieces per style.',
      uk: 'Залежить від виробу й технології — зазвичай від 30 одиниць на модель.',
      ru: 'Зависит от изделия и технологии — обычно от 30 единиц на модель.',
    },
  },
];
