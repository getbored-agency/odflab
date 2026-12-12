import type { StructureResolver } from 'sanity/structure';

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type));

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Контент')
    .items([
      singleton(S, 'siteSettings', 'Налаштування сайту'),
      S.divider(),
      S.documentTypeListItem('category').title('Категорії'),
      S.documentTypeListItem('product').title('Товари'),
      S.documentTypeListItem('collection').title('Колекції'),
      S.divider(),
      S.documentTypeListItem('service').title('Послуги'),
      S.documentTypeListItem('caseStudy').title('Кейси'),
      S.documentTypeListItem('review').title('Відгуки'),
      S.documentTypeListItem('client').title('Клієнти (логотипи)'),
      S.documentTypeListItem('faq').title('FAQ'),
      S.divider(),
      S.documentTypeListItem('post').title('Блог'),
    ]);
