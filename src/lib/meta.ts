import { profile } from '../data/profile';

export function pageTitle(page: string) {
  return `${page} — ${profile.name}`;
}
