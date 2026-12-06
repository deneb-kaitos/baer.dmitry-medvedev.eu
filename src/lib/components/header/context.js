import { createContext } from 'svelte';
import { writable } from 'svelte/store';

/**
 * @typedef {import('svelte').Snippet} Snippet
 */

/**
 * @typedef {import('svelte/store').Writable<Snippet | undefined>} HeaderMenu
 */

/** @type {[() => HeaderMenu, (menu: HeaderMenu) => HeaderMenu]} */
const [getHeaderMenu, setHeaderMenu] = createContext();

function initHeaderMenu() {
  /** @type {HeaderMenu} */
  const menu = writable(undefined);

  setHeaderMenu(menu);
}

export { initHeaderMenu, getHeaderMenu };
