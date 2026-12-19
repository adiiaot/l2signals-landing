import { BUSINESS, FOUNDER } from '@/data/business'
import { SITE_URL, siteUrl } from '@/lib/site'

const organizationId = `${SITE_URL}/#organization`
const websiteId = `${SITE_URL}/#website`
const signalsUrl = siteUrl('/signals')

export const SIGNALS_TITLE = 'L2 Signals — private XAU/USD desk'
export const SIGNALS_DESCRIPTION =
  'L2 Signals is an invitation-only XAU/USD desk with rule-based intraday, swing and macro setups, a public live ledger and published measurement rules.'

/** Organization and website identity for search engines; no unverified business claims. */
export const SITE_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: BUSINESS.name,
      alternateName: BUSINESS.shortName,
      url: SITE_URL,
      description: BUSINESS.description,
      logo: {
        '@type': 'ImageObject',
        url: siteUrl('/images/l2-signals-logo-icon.png'),
      },
      sameAs: [BUSINESS.x, BUSINESS.telegramChannel],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: BUSINESS.email,
          availableLanguage: ['English'],
        },
      ],
      knowsAbout: [
        'Software development',
        'Software development company',
        'IT support',
        'Algorithmic trading tools',
        'Trading technology',
        'Trading software',
        'MetaTrader Expert Advisors',
        'Custom indicators and backtesting',
      ],
      founder: { '@id': `${SITE_URL}/#founder` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: FOUNDER.name,
      alternateName: FOUNDER.alternateName,
      jobTitle: FOUNDER.role,
      url: siteUrl('/#founder'),
      image: siteUrl('/images/founder-aot.jpg'),
      worksFor: { '@id': organizationId },
      sameAs: [FOUNDER.linkedin, FOUNDER.x, FOUNDER.portfolio, FOUNDER.github],
      knowsAbout: ['Software development', 'Trading technology', 'Algorithmic trading tools', 'Product engineering'],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: SITE_URL,
      name: BUSINESS.name,
      alternateName: BUSINESS.shortName,
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
  ],
}

/** Product-page entities connect the searchable brand to the business that builds it. */
export const SIGNALS_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${signalsUrl}#webpage`,
      url: signalsUrl,
      name: SIGNALS_TITLE,
      description: SIGNALS_DESCRIPTION,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      publisher: { '@id': organizationId },
      mainEntity: { '@id': `${signalsUrl}#product` },
      breadcrumb: { '@id': `${signalsUrl}#breadcrumb` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${signalsUrl}#product`,
      name: BUSINESS.shortName,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: signalsUrl,
      description: SIGNALS_DESCRIPTION,
      creator: { '@id': organizationId },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${signalsUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: BUSINESS.shortName, item: signalsUrl },
      ],
    },
  ],
}
