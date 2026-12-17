"use client"

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')

export default function MobileStickyCTA() {
  const [show, setShow] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const suppressed = pathname === '/pay' || pathname === '/dispatch'

  if (!show || suppressed) return null

  return (
    <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
      <div
        className="site-sticky-cta rounded-full flex items-center justify-between gap-2 px-2.5 py-2 shadow-card"
        style={{ background: 'rgb(var(--surface-raised-rgb) / 0.96)', border: '1px solid var(--glass-border)', backdropFilter: 'blur(12px)' }}
      >
        <span className="hidden sm:inline text-xs font-mono text-white/80 pl-2">L2 Signals Services</span>
        <div className="flex items-center gap-2 ml-auto">
          <a href="/services" className="bg-white text-black text-xs font-semibold px-3.5 py-2 rounded-full min-h-[40px] inline-flex items-center">
            Services
          </a>
          <a href={APP_URL} target="_blank" rel="noopener" className="bg-accent-gold text-white text-xs font-semibold px-3.5 py-2 rounded-full min-h-[40px] inline-flex items-center">
            Open app
          </a>
        </div>
      </div>
    </div>
  )
}
