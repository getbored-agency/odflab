import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'review',
  title: 'Відгук',
  type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Цитата', type: 'localeText', validation: (r) => r.required() }),
    defineField({ name: 'name', title: 'Імʼя', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Посада, компанія', type: 'localeString' }),
    defineField({ name: 'company', title: 'Компанія', type: 'string' }),
    defineField({ name: 'logo', title: 'Логотип компанії (SVG/PNG)', type: 'image' }),
    defineField({ name: 'photo', title: 'Фото', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'case', title: 'Повʼязаний кейс', type: 'reference', to: [{ type: 'caseStudy' }] }),
    defineField({ name: 'order', title: 'Порядок', type: 'number' }),
  ],
  preview: { select: { title: 'name', subtitle: 'company', media: 'photo' } },
});
