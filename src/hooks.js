import { bare, langOf } from '#lib/paths.js';

// /id/... serves the same route files as the English address.
export const reroute = ({ url }) => (langOf(url.pathname) === 'id' ? bare(url.pathname) : undefined);
