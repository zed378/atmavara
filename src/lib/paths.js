// Change this if the site moves to another domain: canonical links, sitemap and share previews use it.
export const SITE = 'https://atmavara.zedth.my.id';

const ID_PREFIX = /^\/id(?=\/|$)/;

export const langOf = (path) => (ID_PREFIX.test(path) ? 'id' : 'en');
export const bare = (path) => path.replace(ID_PREFIX, '') || '/';
export const localize = (lang, path) => (lang === 'id' ? (path === '/' ? '/id' : `/id${path}`) : path);
