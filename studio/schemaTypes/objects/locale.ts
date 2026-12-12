import { defineField, defineType } from 'sanity';

/* Field-level translations: { uk, en }. Add a language = add a field here + in web/src/lib/i18n.ts */
export const languages = [
  { id: 'uk', title: 'Українська', isDefault: true },
  { id: 'en', title: 'English' },
];

const fieldset = { name: 'translations', title: 'Переклади', options: { collapsible: true, collapsed: false } };

export const localeString = defineType({
  name: 'localeString',
  title: 'Текст (UA / EN)',
  type: 'object',
  fieldsets: [fieldset],
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'string',
      validation: lang.isDefault ? (r) => r.required() : undefined,
    }),
  ),
});

export const localeText = defineType({
  name: 'localeText',
  title: 'Текст (UA / EN)',
  type: 'object',
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'text',
      rows: 3,
      validation: lang.isDefault ? (r) => r.required() : undefined,
    }),
  ),
});

export const localeStringList = defineType({
  name: 'localeStringList',
  title: 'Список (UA / EN)',
  type: 'object',
  fields: languages.map((lang) =>
    defineField({ name: lang.id, title: lang.title, type: 'array', of: [{ type: 'string' }] }),
  ),
});

export const localeBlock = defineType({
  name: 'localeBlock',
  title: 'Текст статті (UA / EN)',
  type: 'object',
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'array',
      of: [{ type: 'block' }, { type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt' }] }],
    }),
  ),
});
