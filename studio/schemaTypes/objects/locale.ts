import { defineField, defineType } from 'sanity';

/* Field-level translations: { en, uk, ru }. Add a language = add a field here + in web/src/lib/i18n.ts */
export const languages = [
  { id: 'en', title: 'English', isDefault: true },
  { id: 'uk', title: 'Українська' },
  { id: 'ru', title: 'Русский' },
];

const fieldset = { name: 'translations', title: 'Переклади', options: { collapsible: true, collapsed: false } };

export const localeString = defineType({
  name: 'localeString',
  title: 'Текст (EN / UA / RU)',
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
  title: 'Текст (EN / UA / RU)',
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
  title: 'Список (EN / UA / RU)',
  type: 'object',
  fields: languages.map((lang) =>
    defineField({ name: lang.id, title: lang.title, type: 'array', of: [{ type: 'string' }] }),
  ),
});

export const localeBlock = defineType({
  name: 'localeBlock',
  title: 'Текст статті (EN / UA / RU)',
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
