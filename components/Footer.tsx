import Link from 'next/link'
import { BUSINESS, REGISTRATION, registrationLine } from '@/data/business'
import FooterLetter from './FooterLetter'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')
const LINK = 'block text-sm text-text-muted hover:text-accent-gold transition'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer border-t mt-16" style={{ borderColor: 'var(--glass-border)' }}>
      <div className="max-w-5xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div className="space-y-3 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <img src="/images/l2signals_logo.jpg" alt="L2 Signals Services" className="w-9 h-9 rounded-xl object-cover" />
            <div>
              <p className="font-bold text-text-primary">{BUSINESS.name}</p>
              <p className="text-[10px] tracking-[0.12em] text-text-muted uppercase">Software development</p>
            </div>
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            Websites, apps, trading tools and technology support, scoped per project.
          </p>
          {REGISTRATION.registered && (
            <p className="text-[11px] text-text-muted leading-relaxed">{registrationLine()}</p>
          )}
        </div>

        <div>
          <p className="font-bold text-text-primary mb-3 text-xs uppercase tracking-[0.12em]">Business</p>
          <div className="space-y-2">
            <Link href="/services" className={LINK}>Services</Link>
            <Link href="/app" className={LINK}>Our App</Link>
            <Link href="/quote" className={LINK}>Get a quote</Link>
            <Link href="/dispatch" className={LINK}>Dispatch letter</Link>
          </div>
        </div>

        <div>
          <p className="font-bold text-text-primary mb-3 text-xs uppercase tracking-[0.12em]">L2 Signals App</p>
          <div className="space-y-2">
            <a href={APP_URL} target="_blank" rel="noopener" className={LINK}>Open the app</a>
            <a href={`${APP_URL}/legal`} className={LINK}>Legal &amp; policies</a>
            <a href={`${APP_URL}/legal/terms`} className={LINK}>Terms of service</a>
            <a href={`${APP_URL}/legal/privacy`} className={LINK}>Privacy policy</a>
            <a href={`${APP_URL}/legal/trading-risk-disclosure`} className={LINK}>Trading risk disclosure</a>
          </div>
        </div>

        <div>
          <p className="font-bold text-text-primary mb-3 text-xs uppercase tracking-[0.12em]">Contact</p>
          <div className="space-y-2">
            <a href={`mailto:${BUSINESS.email}`} className="block text-sm text-accent-gold hover:underline break-all">
              {BUSINESS.email}
            </a>
            <a href={BUSINESS.telegramSupport} target="_blank" rel="noopener" className={LINK}>
              Telegram — {BUSINESS.telegramSupportHandle}
            </a>
            <a href={BUSINESS.telegramChannel} target="_blank" rel="noopener" className={LINK}>
              Public channel — @l2signals
            </a>
            <a href={BUSINESS.x} target="_blank" rel="noopener" className={LINK}>
              X — @l2signals
            </a>
          </div>
        </div>
      </div>

      <FooterLetter />

      <div className="max-w-5xl mx-auto px-4 pb-6">
        <p
          className="rounded-xl p-3 text-[11px] text-text-muted leading-relaxed"
          style={{ background: 'rgb(var(--status-warn-rgb) / 0.05)', border: '1px solid rgb(var(--status-warn-rgb) / 0.2)' }}
        >
          Trading involves a high risk of loss. Nothing on this site is financial advice or a promise of profit.
        </p>
      </div>

      <div
        className="max-w-5xl mx-auto px-4 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-text-muted"
        style={{ borderColor: 'var(--glass-border)' }}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/services" className="hover:text-accent-gold">Services</Link>
          <Link href="/app" className="hover:text-accent-gold">Our App</Link>
          <a href={`${APP_URL}/legal`} className="hover:text-accent-gold">Legal</a>
          <Link href="/#contact" className="hover:text-accent-gold">Contact</Link>
        </div>
        <p className="text-center sm:text-right">© {year} {BUSINESS.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
