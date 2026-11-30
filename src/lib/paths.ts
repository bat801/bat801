// GitHub Pages serves this repository from a subpath: https://bat801.github.io/bat801/.
// Astro exposes that prefix as import.meta.env.BASE_URL, and every internal link goes
// through withBase so the build works both for a project page and for a root domain.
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
