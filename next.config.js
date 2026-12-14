/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: { serverActions: { allowedOrigins: ['l2signals.com'] } },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Start in report-only mode so payment/provider and framework needs can
          // be observed before any enforcing policy is considered.
          {
            key: 'Content-Security-Policy-Report-Only',
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'none'",
              "form-action 'self' https://*.paystack.com",
              "script-src 'self' 'unsafe-inline' https://*.paystack.com https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com",
              "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com wss://*.firebaseio.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
              "frame-src https://*.paystack.com https://www.googletagmanager.com",
            ].join('; '),
          },
          // This applies to the apex only. Do not add includeSubDomains until
          // operator.* and app.* HTTPS certificates are independently verified.
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        ],
      },
    ]
  },
  /**
   * The legal documents live at their canonical routes (`/terms`, `/policies/*`).
   * These aliases give the requested `/legal/*` address surface without
   * duplicating the content or creating two versions that could drift.
   */
  async redirects() {
    return [
      { source: '/legal/terms', destination: '/terms', permanent: true },
      { source: '/legal/privacy', destination: '/privacy', permanent: true },
      { source: '/legal/risk-disclosure', destination: '/policies/trading-risk-disclosure', permanent: true },
      { source: '/legal/trading-risk-disclosure', destination: '/policies/trading-risk-disclosure', permanent: true },
      { source: '/legal/subscription', destination: '/policies/subscription-terms', permanent: true },
      { source: '/legal/subscription-terms', destination: '/policies/subscription-terms', permanent: true },
      { source: '/legal/performance', destination: '/policies/performance-measurement', permanent: true },
      { source: '/legal/performance-measurement', destination: '/policies/performance-measurement', permanent: true },
      { source: '/legal/signal-access', destination: '/policies/signal-access-and-delivery', permanent: true },
      { source: '/legal/signal-access-and-delivery', destination: '/policies/signal-access-and-delivery', permanent: true },
      { source: '/legal/acceptable-use', destination: '/policies/acceptable-use', permanent: true },
      { source: '/legal/refunds', destination: '/policies/refunds-and-cancellations', permanent: true },
      { source: '/legal/refunds-and-cancellations', destination: '/policies/refunds-and-cancellations', permanent: true },
      { source: '/legal/founding-members', destination: '/policies/founding-members-programme', permanent: true },
      { source: '/legal/founding-members-programme', destination: '/policies/founding-members-programme', permanent: true },
      { source: '/legal/founding-member-extension', destination: '/policies/founding-member-extension', permanent: true },
    ]
  },
}

module.exports = nextConfig
