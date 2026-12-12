import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Налаштування сайту',
  type: 'document',
  fields: [
    defineField({ name: 'telegram', title: 'Telegram (посилання)', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'whatsapp', title: 'WhatsApp (посилання wa.me)', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'address', title: 'Адреса', type: 'localeString' }),
    defineField({ name: 'seoDescription', title: 'Опис для пошуку (головна)', type: 'localeText' }),
  ],
  preview: { prepare: () => ({ title: 'Налаштування сайту' }) },
});
