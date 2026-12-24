export const clean = (v, max = 255) =>
  typeof v === 'string' ? v.trim().slice(0, max) || null : null;

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || '');
export const isMobile = (v) => /^\+?[0-9][0-9\s-]{6,16}$/.test(v || '');

export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);

/** Wraps async route handlers so errors reach the error middleware. */
export const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
