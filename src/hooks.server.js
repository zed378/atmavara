export const handle = ({ event, resolve }) => {
  const lang = /^\/id(\/|$)/.test(event.url.pathname) ? 'id' : 'en';
  return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
};
