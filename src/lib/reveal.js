const TARGETS = [
  'section.band > h2', 'section.band > p', '.say > *', '.facts dl > div', '.rows > a', '.three > div',
  '.steps > li', '.no > li', '.arts > a', '.faq details', '.end > .acts', '.grp > h2', '.area',
  '.bio > *', '.creed > *', '.name dl > div', '.desk', '.cols > article', '.map', '.reach', '.wf', '.prose > *'
].join(',');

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
          const delay = Math.min(i, 5) * 110;
          e.target.style.setProperty('--d', `${delay}ms`);
          e.target.classList.add('in');
          observer.unobserve(e.target);
          // Drop the classes afterwards so each element gets its own hover transition back.
          timers.add(setTimeout(() => settle(e.target), delay + 1400));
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
