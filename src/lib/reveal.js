// Headings and the main lists only; body copy stays put so reading is never held back.
const TARGETS = ['section.band > h2', '.say > h2', '.grp > h2', '.rows > a', '.steps > li', '.arts > a'].join(',');

// Hides only what is still below the fold, so nothing flashes and the page reads fully without JS.
export function reveal(root) {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {};

  const timers = new Set();
  const pending = [...root.querySelectorAll(TARGETS)].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92);

  const settle = (el) => {
    el.classList.remove('rv', 'in');
    el.style.removeProperty('--d');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const delay = Math.min(i, 4) * 140;
          e.target.style.setProperty('--d', `${delay}ms`);
          e.target.classList.add('in');
          observer.unobserve(e.target);
          // Drop the classes afterwards so each element gets its own hover transition back.
          timers.add(setTimeout(() => settle(e.target), delay + 900));
        });
    },
    { rootMargin: '0px 0px -7% 0px' }
  );

  for (const el of pending) {
    el.classList.add('rv');
    observer.observe(el);
  }

  return () => {
    observer.disconnect();
    timers.forEach(clearTimeout);
    pending.forEach(settle);
  };
}
