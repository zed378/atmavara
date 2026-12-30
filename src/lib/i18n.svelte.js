import { page } from '$app/state';
import { langOf } from './paths.js';

const KEY = 'atmavara-lang';

export const i18n = {
  get lang() {
    return langOf(page.url.pathname);
  },
  get isId() {
    return this.lang === 'id';
  }
};

export const remember = (lang) => {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Blocked storage: the address still carries the language.
  }
};

export const prefersId = () => {
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // Blocked storage: fall back to the browser language.
  }
  return saved ? saved === 'id' : /^id\b/i.test(navigator.language || '');
};
