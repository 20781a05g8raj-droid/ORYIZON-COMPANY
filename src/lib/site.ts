export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.oryizon.com'
).replace(/\/+$/, '');

export function absoluteUrl(path: string = '/'): string {
  if (!path) return SITE_URL;
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}
