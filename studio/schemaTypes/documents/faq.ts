import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'faq',
  title: 'Питання',
  type: 'document',
  fields: [
    defineField({ name: 'question', title: 'Питання', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'answer', title: 'Відповідь', type: 'localeText', validation: (r) => r.required() }),
    defineField({ name: 'showOnHome', title: 'Показувати на головній', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', title: 'Порядок', type: 'number' }),
  ],
  preview: { select: { title: 'question.en' } },
});
