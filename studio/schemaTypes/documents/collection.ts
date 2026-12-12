import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'collection',
  title: 'Колекція',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Назва', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', options: { source: 'title.en' }, validation: (r) => r.required() }),
    defineField({ name: 'text', title: 'Опис', type: 'localeText' }),
    defineField({ name: 'image', title: 'Головне фото (вертикальне)', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'hero', title: 'Фото на перший екран (горизонтальне)', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'products', title: 'Товари (перші 4 — на головній)', type: 'array', of: [{ type: 'reference', to: [{ type: 'product' }] }] }),
    defineField({ name: 'featured', title: 'Показувати на головній', type: 'boolean', initialValue: false }),
    defineField({ name: 'order', title: 'Порядок', type: 'number' }),
  ],
  preview: { select: { title: 'title.en', media: 'image' } },
});
