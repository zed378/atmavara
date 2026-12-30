const KEY = 'atmavara-lang';

let current = $state('en');

export const i18n = {
  get lang() {
    return current;
  },
  get isId() {
    return current === 'id';
  },
  set(next) {
    if (next !== 'en' && next !== 'id') return;
    current = next;
    if (typeof document !== 'undefined') document.documentElement.lang = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Private mode or blocked storage: selection stays active for this visit.
    }
  },
  init() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'en' || saved === 'id') {
        current = saved;
      } else if (typeof navigator !== 'undefined' && /^id\b/i.test(navigator.language || '')) {
        current = 'id';
      }
    } catch {
      // Ignore storage read errors.
    }
    if (typeof document !== 'undefined') document.documentElement.lang = current;
  }
};
