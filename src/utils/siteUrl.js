import { profile } from '../data/portfolio';

export function getDefaultSiteUrl() {
  if (profile.siteUrl && profile.siteUrl.trim()) return profile.siteUrl.trim();
  if (
    typeof window !== 'undefined' &&
    !window.location.hostname.includes('localhost') &&
    !window.location.hostname.startsWith('127.')
  ) {
    return window.location.origin;
  }
  return 'https://github.com/karan127-prog/Portfolio';
}
