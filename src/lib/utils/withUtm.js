import { page } from '$app/state';
import { config } from '#lib/config.js';

/**
 * @param {string} href
 * @returns {string}
 */
export function withUtm(href) {
  const url = new URL(href);

  for (const [key, value] of Object.entries(config.utm)) {
    url.searchParams.set(key, value);
  }

  const campaign = page.url.pathname.replace(/^\/|\/$/g, '') || 'home';

  url.searchParams.set('utm_campaign', campaign);

  return url.href;
}
