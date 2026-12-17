"use client"
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { useTheme } from 'next-themes'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')

const LINKS = [
  { label: 'Services', href: '/services', external: false },
  { label: 'Our App', href: '/app', external: false },
  { label: 'Legal', href: `${APP_URL}/legal`, external: true },
  { label: 'Contact', href: '/#contact', external: false },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  useEffect(() => {
    if (!open) return
    const node = drawerRef.current
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab' || !node) return
      const focusable = node.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/images/l2signals_logo.jpg" alt="L2 Signals Services" className="w-9 h-9 rounded-xl object-cover border" style={{ borderColor: 'var(--glass-border)' }} />
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-text-primary">L2 Signals Services</p>
              <p className="text-[10px] tracking-[0.12em] text-text-muted uppercase">Software · Trading Technology</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {LINKS.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} className="site-nav-link px-3 py-2 rounded-full text-sm font-medium text-text-secondary transition hover:text-text-primary">
                  {l.label}
                </a>
              ) : (
                <a key={l.label} href={l.href} className="site-nav-link px-3 py-2 rounded-full text-sm font-medium text-text-secondary transition hover:text-text-primary">
                  {l.label}
                </a>
              )
            )}
          </nav>
          <div className="flex items-center gap-1.5">
            <a href={APP_URL} target="_blank" rel="noopener" className="site-header__cta hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full transition">
              Open app <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
            </a>
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors"
              style={{ background: 'rgb(var(--surface-overlay-rgb))', borderColor: 'var(--glass-border)' }}
            >
              {mounted && theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center border"
              style={{ background: 'rgb(var(--surface-overlay-rgb))', borderColor: 'var(--glass-border)' }}
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden" />
            <motion.div
              ref={drawerRef}
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-[85vw] max-w-[320px] z-50 md:hidden flex flex-col"
              style={{ background: 'rgb(var(--surface-raised-rgb))', borderLeft: '1px solid var(--glass-border)' }}
            >
              <div className="h-16 flex items-center justify-between px-4 border-b" style={{ borderColor: 'var(--glass-border)' }}>
                <span className="text-sm font-bold">L2 Signals Services</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="w-10 h-10 rounded-lg border flex items-center justify-center" style={{ borderColor: 'var(--glass-border)' }}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 p-4 space-y-1 overflow-y-auto">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="w-full block text-left px-3 py-3 rounded-xl text-base font-medium text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <div className="p-4 border-t space-y-2" style={{ borderColor: 'var(--glass-border)' }}>
                <a href={APP_URL} target="_blank" rel="noopener" onClick={() => setOpen(false)} className="btn-primary w-full justify-center min-h-[44px]">
                  Open app <ArrowUpRight className="w-4 h-4" aria-hidden />
                </a>
                <a href="/quote" onClick={() => setOpen(false)} className="btn-secondary w-full justify-center min-h-[44px]">
                  Get a quote
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
