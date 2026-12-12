import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'caseStudy',
  title: 'Кейс',
  type: 'document',
  fields: [
    defineField({ name: 'client', title: 'Клієнт', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'project', title: 'Проєкт', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', options: { source: 'project.en' }, validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Категорія', type: 'localeString' }),
    defineField({ name: 'tags', title: 'Фільтри', type: 'array', of: [{ type: 'string' }], options: { list: ['brands', 'communities', 'events', 'gifts', 'packaging'] } }),
    defineField({ name: 'year', title: 'Рік', type: 'number', validation: (r) => r.required().min(2018) }),
    defineField({ name: 'cover', title: 'Обкладинка / прев’ю', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'summary', title: 'Що сталося (коротко)', type: 'localeText' }),
    defineField({ name: 'body', title: 'Історія кейсу', type: 'localeBlock' }),
    defineField({ name: 'gallery', title: 'Галерея', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
  ],
  orderings: [{ title: 'Рік', name: 'year', by: [{ field: 'year', direction: 'desc' }] }],
  preview: { select: { title: 'project.en', subtitle: 'client', media: 'cover' } },
});
