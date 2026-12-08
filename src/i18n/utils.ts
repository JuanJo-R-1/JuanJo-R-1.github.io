import es from './es.json';
import en from './en.json';

export const languages = { es, en } as const;
export type Lang = keyof typeof languages;

export function t(lang: Lang) {
  return languages[lang];
}

export function path(lang: Lang, slug = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === 'en' ? '/en' : '';
  return `${base}${prefix}/${slug}`.replace(/\/+$/, '/') ;
}
