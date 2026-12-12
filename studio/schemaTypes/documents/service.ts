import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'service',
  title: 'Послуга',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Назва', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', options: { source: 'title.en' }, validation: (r) => r.required() }),
    defineField({ name: 'text', title: 'Опис', type: 'localeText' }),
    defineField({ name: 'includes', title: 'Що включає', type: 'localeStringList' }),
    defineField({ name: 'figure', title: 'Інфографіка (PNG з прозорим фоном)', type: 'image' }),
    defineField({ name: 'figTitle', title: 'Підпис інфографіки, напр. TECH FLAT', type: 'string' }),
    defineField({ name: 'order', title: 'Порядок', type: 'number' }),
  ],
  preview: { select: { title: 'title.en', media: 'figure' } },
});
