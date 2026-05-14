const ROOT_DOMAIN = 'guiadaferrugem.com.br';
const RESERVED_SUBDOMAINS = new Set(['www', 'api', 'admin']);

export function extractTenantSlug(host: string | null | undefined): string | null {
  if (!host) return null;

  const hostname = host.split(':')[0].toLowerCase();

  if (!hostname.endsWith(`.${ROOT_DOMAIN}`)) return null;

  const sub = hostname.slice(0, -ROOT_DOMAIN.length - 1);
  if (!sub || sub.includes('.')) return null;
  if (RESERVED_SUBDOMAINS.has(sub)) return null;
  if (!/^[a-z0-9-]{1,63}$/.test(sub)) return null;

  return sub;
}
