import { en, type Dictionary } from './en';
import { ru } from './ru';
import { sr } from './sr';
import { de } from './de';
import { ba } from './ba';

export const defaultLocale = 'en';

export const languages = {
  en: 'English',
  ru: 'Русский',
  sr: 'Srpski',
  de: 'Deutsch',
  ba: 'Башҡортса',
} as const;

export type Locale = keyof typeof languages;

export const locales = Object.keys(languages) as Locale[];

const dictionaries: Record<Locale, Dictionary> = { en, ru, sr, de, ba };

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && value in languages;
}

export function getDictionary(locale: Locale | string | undefined): Dictionary {
  return isLocale(locale) ? dictionaries[locale] : en;
}

export function useTranslations(locale: string | undefined) {
  return getDictionary(locale);
}

// Prefixes a root-relative path with the locale segment. English stays at the root.
export function localizedPath(path: string, locale: string = defaultLocale) {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

// Locale segment of the current URL, or English for an unprefixed path.
export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split('/').filter(Boolean)[0];
  return isLocale(segment) ? segment : defaultLocale;
}
