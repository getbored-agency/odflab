import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'client',
  title: 'Клієнт',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Назва', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'logo', title: 'Логотип (SVG, одноколірний)', type: 'image' }),
    defineField({ name: 'order', title: 'Порядок', type: 'number' }),
  ],
  preview: { select: { title: 'name', media: 'logo' } },
});
