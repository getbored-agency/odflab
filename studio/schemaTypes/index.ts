import { localeString, localeText, localeStringList, localeBlock } from './objects/locale';
import siteSettings from './documents/siteSettings';
import category from './documents/category';
import product from './documents/product';
import collection from './documents/collection';
import service from './documents/service';
import caseStudy from './documents/caseStudy';
import review from './documents/review';
import client from './documents/client';
import faq from './documents/faq';
import post from './documents/post';

export const schemaTypes = [
  localeString,
  localeText,
  localeStringList,
  localeBlock,
  siteSettings,
  category,
  product,
  collection,
  service,
  caseStudy,
  review,
  client,
  faq,
  post,
];
