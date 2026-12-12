import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'category',
  title: 'Категорія',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Назва', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', options: { source: 'title.en' }, validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Короткий опис', type: 'localeText' }),
    defineField({ name: 'image', title: 'Пекшот (3:4, світлий фон)', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: 'order', title: 'Порядок', type: 'number' }),
  ],
  orderings: [{ title: 'Порядок', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.en', media: 'image' } },
});
