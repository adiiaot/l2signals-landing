const DEFAULT_SITE_ORIGIN = 'https://l2signals.com'

/** Resolve the canonical origin from configuration, falling back to the live apex domain. */
export function resolveSiteOrigin(configured?: string): string {
  const candidate = configured?.trim() || DEFAULT_SITE_ORIGIN

  try {
    const url = new URL(candidate)
    if ((url.protocol === 'https:' || url.protocol === 'http:') && url.host) return url.origin
  } catch {
    // Invalid deployment config must not leak a preview host into canonical URLs.
  }

  return DEFAULT_SITE_ORIGIN
}

/** Build a canonical absolute URL from a route path and the shared site origin. */
export function siteUrl(path = ''): string {
  const suffix = path ? `/${path.replace(/^\/+/, '')}` : ''
  return `${SITE_URL}${suffix}`
}

export const SITE_URL = resolveSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL)
