import { langOf } from '#lib/paths.js';

export const handle = ({ event, resolve }) =>
  resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', langOf(event.url.pathname)) });
