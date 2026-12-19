import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MobileStickyCTA from '../components/MobileStickyCTA'
import Analytics from '../components/Analytics'
import { SITE_URL } from '@/lib/site'
import JsonLd from '@/components/JsonLd'
import { SITE_STRUCTURED_DATA } from '@/lib/seo'

/**
 * One env var owns the public origin: OG images, canonical URLs and the sitemap
 * all derive from it. The live apex is the safe default; set
 * NEXT_PUBLIC_SITE_URL in Vercel to override it for a deployment.
 */
const DESCRIPTION =
  'L2 Signals Services is a software development company working in trading technology, IT support and algorithmic trading tools. L2 Signals is its private XAU/USD research product and proof of work.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  ...(process.env.GOOGLE_SITE_VERIFICATION?.trim()
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } }
    : {}),
  title: {
    default: 'L2 Signals Services — Software Development Company',
    template: '%s | L2 Signals Services',
  },
  description: DESCRIPTION,
  openGraph: {
    title: 'L2 Signals Services — Software Development Company',
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'L2 Signals Services',
    type: 'website',
    images: [{ url: '/images/l2signals_cover_banner.jpg', alt: 'L2 Signals Services — software and trading technology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'L2 Signals Services — Software Development Company',
    description: DESCRIPTION,
    images: ['/images/l2signals_cover_banner.jpg'],
  },
  icons: {
    icon: [
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Analytics />
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <JsonLd data={SITE_STRUCTURED_DATA} />
          <Navbar />
          <main className="site-main">{children}</main>
          <Footer />
          <MobileStickyCTA />
        </ThemeProvider>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add('visible')})},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});function w(){document.querySelectorAll('.scroll-reveal:not([data-obs])').forEach(function(el){el.setAttribute('data-obs','1');o.observe(el)})}document.addEventListener('DOMContentLoaded',w);new MutationObserver(w).observe(document.body,{childList:true,subtree:true})}catch(e){}})()` }} />
      </body>
    </html>
  )
}
