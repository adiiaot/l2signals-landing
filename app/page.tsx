import type { Metadata } from 'next'
import Hero from '../components/Hero'
import DeskSection from '../components/DeskSection'
import AboutBusiness from '../components/AboutBusiness'
import Products from '../components/Products'
import ProofOfWork from '../components/ProofOfWork'
import Why from '../components/Why'
import FAQ from '../components/FAQ'
import Founder from '../components/Founder'
import Link from 'next/link'
import { BUSINESS } from '../data/business'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return (
    <div className="business-home space-y-2">
      <Hero />
      <DeskSection />
      <AboutBusiness />
      <Products />
      <ProofOfWork />
      <Founder />
      <Why />
      <FAQ />

      <section id="contact" className="max-w-6xl mx-auto px-4 py-6 scroll-reveal scroll-mt-20">
        <div className="card text-center">
          <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">Contact the business</p>
          <h3 className="text-base sm:text-lg font-bold mt-1">A project to scope, or a question before an invite?</h3>
          <p className="text-xs text-text-muted mt-2 leading-relaxed max-w-xl mx-auto">
            Tell us what you need built, or ask about access to L2 Signals. Messages are answered by a person.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 mt-4">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center break-all"
            >
              {BUSINESS.email}
            </a>
            <a
              href={BUSINESS.telegramSupport}
              target="_blank"
              rel="noopener"
              className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center"
            >
              Telegram — {BUSINESS.telegramSupportHandle}
            </a>
            <Link href="/quote" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
