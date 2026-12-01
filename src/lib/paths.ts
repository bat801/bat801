// GitHub Pages serves this repository from a subpath: https://bat801.github.io/bat801/.
// Astro exposes that prefix as import.meta.env.BASE_URL, and every internal link goes
// through withBase so the build works both for a project page and for a root domain.
import { defaultLocale, localizedPath } from '../i18n';

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}${path}`;
}

// Path of the current page with the base prefix removed, used for navigation state.
export function pagePath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return pathname.slice(base.length) || '/';
}

// Internal link for a page in a given locale: /work/ stays as is for English,
// /ru/work/ for the rest. The result already includes the deployment base.
export function localeHref(path: string, locale: string = defaultLocale): string {
  return withBase(localizedPath(path, locale));
}

// Removes the locale segment from a base-less path, so /ru/work/ becomes /work/.
export function stripLocale(path: string, locale: string = defaultLocale): string {
  if (locale === defaultLocale) return path;
  const prefix = `/${locale}`;
  if (path === prefix || path === `${prefix}/`) return '/';
  return path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path;
}

// English CV lives at /cv/batyr-nuriev-cv.pdf; other locales have their own print.
export function cvPdfPath(locale: string = defaultLocale): string {
  return locale === defaultLocale ? '/cv/batyr-nuriev-cv.pdf' : `/cv/batyr-nuriev-cv-${locale}.pdf`;
}
