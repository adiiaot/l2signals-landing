import type { Metadata } from 'next'
import ServicesTabs from './ServicesTabs'

export const metadata: Metadata = {
  alternates: { canonical: '/services' },
  title: 'Services — websites, apps and trading systems',
  description:
    'L2 Signals Services builds websites, mobile apps, trading systems, EAs and indicators, and provides IT support and technology consultancy.',
}

export default function ServicesPage() {
  return (
    <div className="editorial-page max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="max-w-3xl">
        <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">Services</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold leading-tight">Software, IT and trading technology.</h1>
        <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
          Pick a track. We scope the work and quote it before anything starts.
        </p>
      </div>
      <ServicesTabs />
    </div>
  )
}
