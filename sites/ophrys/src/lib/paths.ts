/**
 * Every address on the site goes through here, so the whole house can also live in a folder of another website.
 * On its own domain these return the path unchanged. In a folder, pages also get the closing slash that host expects.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A page: to('/gowns/iris'), to('/bespoke?gown=iris#enquire'). */
export const to = (path: string): string => {
  if (!base) return path;
  const at = path.search(/[?#]/), page = at < 0 ? path : path.slice(0, at), rest = at < 0 ? '' : path.slice(at);
  return `${base}${page.replace(/\/$/, '')}/${rest}`;
};
/** A file: file('/fonts/ui.woff2'). */
export const file = (path: string): string => base + path;
/** The reverse: what a full address is called inside the house. */
export const inside = (pathname: string): string => pathname.slice(base.length).replace(/\/$/, '') || '/';
