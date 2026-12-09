import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MobileStickyCTA from '../components/MobileStickyCTA'
import { SITE_URL } from '@/lib/site'

/**
 * One env var owns the public origin: OG images, canonical URLs and the sitemap
 * all derive from it. The live apex is the safe default; set
 * NEXT_PUBLIC_SITE_URL in Vercel to override it for a deployment.
 */
const DESCRIPTION =
  'L2 Signals Services is a software development business: software, IT support, algorithmic trading tools and technology consultancy. It also builds and runs L2 Signals, a private invite-only trading product, as proof of work. No profit is guaranteed.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: {
    default: 'L2 Signals Services — Software, IT & Trading Technology',
    template: '%s | L2 Signals Services',
  },
  description: DESCRIPTION,
  openGraph: {
    title: 'L2 Signals Services — Software, IT & Trading Technology',
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'L2 Signals Services',
    type: 'website',
    images: ['/images/l2signals_cover_banner.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'L2 Signals Services — Software, IT & Trading Technology',
    description: DESCRIPTION,
    images: ['/images/l2signals_cover_banner.jpg'],
  },
  icons: { icon: '/images/l2signals_logo.jpg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileStickyCTA />
        </ThemeProvider>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add('visible')})},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});function w(){document.querySelectorAll('.scroll-reveal:not([data-obs])').forEach(function(el){el.setAttribute('data-obs','1');o.observe(el)})}document.addEventListener('DOMContentLoaded',w);new MutationObserver(w).observe(document.body,{childList:true,subtree:true})}catch(e){}})()` }} />
      </body>
    </html>
  )
}
