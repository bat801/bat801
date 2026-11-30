import { en } from './en';

export const defaultLocale = 'en';

export const languages = {
  en: 'English',
  ru: 'Русский',
  sr: 'Српски',
  de: 'Deutsch',
  ba: 'Башҡорт',
} as const;

export type Locale = keyof typeof languages;

const dictionaries: Record<string, typeof en> = { en };

export function useTranslations(locale: string | undefined) {
  return dictionaries[locale ?? defaultLocale] ?? en;
}

export function localizedPath(path: string, locale: string = defaultLocale) {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}
