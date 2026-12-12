import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'product',
  title: 'Товар',
  type: 'document',
  groups: [
    { name: 'main', title: 'Основне', default: true },
    { name: 'specs', title: 'Характеристики' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Назва', type: 'localeString', group: 'main', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', group: 'main', options: { source: 'title.en' }, validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Категорія', type: 'reference', to: [{ type: 'category' }], group: 'main', validation: (r) => r.required() }),
    defineField({ name: 'types', title: 'Тип (фільтр у категорії)', type: 'array', of: [{ type: 'string' }], options: { list: ['oversized', 'regular', 'zip', 'heavyweight'] }, group: 'main' }),
    defineField({ name: 'order', title: 'Порядок', type: 'number', group: 'main' }),
    defineField({ name: 'meta', title: 'Підпис під фото (тканина · щільність)', type: 'localeString', group: 'main' }),
    defineField({ name: 'description', title: 'Опис', type: 'localeText', group: 'main' }),
    defineField({
      name: 'images',
      title: 'Фото (перше — обкладинка, 3:4)',
      type: 'array',
      group: 'main',
      of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt' }] })],
      validation: (r) => r.min(1),
    }),
    defineField({ name: 'fabric', title: 'Тканина / склад', type: 'localeString', group: 'specs' }),
    defineField({ name: 'weight', title: 'Щільність, г/м²', type: 'number', group: 'specs' }),
    defineField({ name: 'fit', title: 'Посадка', type: 'localeString', group: 'specs' }),
    defineField({ name: 'sizes', title: 'Розміри', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, group: 'specs' }),
    defineField({
      name: 'colors',
      title: 'Кольори',
      type: 'array',
      group: 'specs',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            { name: 'name', title: 'Назва', type: 'localeString' },
            { name: 'hex', title: 'HEX', type: 'string' },
          ],
          preview: { select: { title: 'name.en', subtitle: 'hex' } },
        }),
      ],
    }),
    defineField({ name: 'techniques', title: 'Техніки нанесення', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, group: 'specs' }),
    defineField({ name: 'minOrder', title: 'Мінімальний тираж', type: 'number', group: 'specs' }),
  ],
  preview: { select: { title: 'title.en', subtitle: 'meta.en', media: 'images.0' } },
});
