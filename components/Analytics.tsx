'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

/**
 * Analytics — one place, two ids.
 *
 * GTM-K8C8RLQ4 is a Tag Manager *container*: it is loaded with the official
 * container snippet (gtm.start + gtm.js) so tags configured in the GTM UI run.
 *
 * G-BK3BD1QYQV is the GA4 *measurement id*. It is loaded directly with the
 * Google tag (gtag.js) so page views are recorded even if the container has no
 * GA4 tag configured yet. `gtag('config')` sends the first page view itself;
 * the effect below sends one for every client-side navigation, which a plain
 * gtag snippet would miss in a Next.js app.
 *
 * If a GA4 tag for the same measurement id is ever added inside the GTM
 * container, remove one of the two or every page view will be counted twice.
 */
const GTM_ID = 'GTM-K8C8RLQ4'
const GA4_ID = 'G-BK3BD1QYQV'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export default function Analytics() {
  const pathname = usePathname()
  const firstLoad = useRef(true)

  useEffect(() => {
    if (firstLoad.current) {
      // gtag('config') already reported this first page.
      firstLoad.current = false
      return
    }
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'page_view', {
      page_path: pathname + window.location.search,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [pathname])

  return (
    <>
      {/* Google tag (GA4) */}
      <Script
        id="ga4-js"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
gtag('config', '${GA4_ID}');`}
      </Script>

      {/* Google Tag Manager container */}
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
      </Script>
      <Script
        id="gtm-js"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  )
}
