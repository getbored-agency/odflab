import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'post',
  title: 'Стаття',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Заголовок', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', options: { source: 'title.en' }, validation: (r) => r.required() }),
    defineField({ name: 'publishedAt', title: 'Дата', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'tag', title: 'Рубрика', type: 'localeString' }),
    defineField({ name: 'excerpt', title: 'Анонс', type: 'localeText' }),
    defineField({ name: 'cover', title: 'Обкладинка', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'body', title: 'Текст', type: 'localeBlock' }),
    defineField({ name: 'featured', title: 'Головна стаття блогу', type: 'boolean', initialValue: false }),
  ],
  orderings: [{ title: 'Дата', name: 'date', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title.uk', subtitle: 'publishedAt', media: 'cover' } },
});
