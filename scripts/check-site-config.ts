import assert from 'node:assert/strict'
import sitemap from '../app/sitemap'
import robots from '../app/robots'
import { resolveSiteOrigin, SITE_URL } from '../lib/site'
import { SIGNALS_DESCRIPTION, SIGNALS_STRUCTURED_DATA, SIGNALS_TITLE, SITE_STRUCTURED_DATA } from '../lib/seo'

const nextConfig = require('../next.config.js') as {
  poweredByHeader: boolean
  headers: () => Promise<Array<{ headers: Array<{ key: string; value: string }> }>>
}

async function main() {
assert.equal(resolveSiteOrigin('https://l2signals.com/preview/'), 'https://l2signals.com')
assert.equal(resolveSiteOrigin('https://operator.l2signals.com'), 'https://operator.l2signals.com')
assert.equal(resolveSiteOrigin('javascript:alert(1)'), 'https://l2signals.com')
assert.equal(resolveSiteOrigin('not a URL'), 'https://l2signals.com')

const sitemapEntries = sitemap()
assert.ok(sitemapEntries.length > 0, 'sitemap includes public routes')
assert.ok(sitemapEntries.every((entry) => new URL(entry.url).origin === SITE_URL), 'sitemap uses one canonical origin')
assert.ok(sitemapEntries.some((entry) => entry.url === `${SITE_URL}/signals`), 'sitemap includes the L2 Signals product page')

const siteGraph = SITE_STRUCTURED_DATA['@graph']
assert.ok(siteGraph.some((entry) => entry['@type'] === 'Organization' && entry.name === 'L2 Signals Services'))
assert.ok(siteGraph.some((entry) => entry['@type'] === 'WebSite' && entry.alternateName === 'L2 Signals'))
assert.ok(siteGraph.some((entry) => entry['@type'] === 'Person' && entry.name === 'Oluwadare Taye Ayo'))
const signalsGraph = SIGNALS_STRUCTURED_DATA['@graph']
const signalsPage = signalsGraph.find((entry) => entry['@type'] === 'WebPage')
const signalsProduct = signalsGraph.find((entry) => entry['@type'] === 'SoftwareApplication')
assert.equal(signalsPage?.name, SIGNALS_TITLE)
assert.equal(signalsPage?.description, SIGNALS_DESCRIPTION)
assert.equal(signalsProduct?.name, 'L2 Signals')
assert.equal(signalsProduct?.url, `${SITE_URL}/signals`)
assert.ok(!('offers' in (signalsProduct ?? {})), 'structured data does not publish an access price')

const crawlRules = robots()
assert.equal(crawlRules.sitemap, `${SITE_URL}/sitemap.xml`)
assert.equal(crawlRules.host, new URL(SITE_URL).host)
assert.deepEqual(crawlRules.rules, {
  userAgent: '*',
  allow: '/',
  disallow: ['/api/', '/pay'],
})

assert.equal(nextConfig.poweredByHeader, false)
const responseHeaders = (await nextConfig.headers())[0].headers
const headerValue = (name: string) => responseHeaders.find((header) => header.key === name)?.value
assert.equal(headerValue('X-Content-Type-Options'), 'nosniff')
assert.equal(headerValue('X-Frame-Options'), 'DENY')
assert.equal(headerValue('Referrer-Policy'), 'strict-origin-when-cross-origin')
assert.ok(headerValue('Content-Security-Policy-Report-Only')?.includes("frame-ancestors 'none'"))
assert.equal(headerValue('Strict-Transport-Security'), 'max-age=31536000')
assert.ok(!headerValue('Strict-Transport-Security')?.includes('includeSubDomains'))

console.log(`Site metadata checks passed for ${SITE_URL} (${sitemapEntries.length} sitemap routes).`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
