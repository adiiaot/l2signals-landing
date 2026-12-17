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
    const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')
    return [
      // The product lives on app.l2signals.com. /signals is retired and /app is the
      // short portfolio page on the business site.
      { source: '/signals', destination: '/app', permanent: true },
      { source: '/signals/:path*', destination: '/app', permanent: true },

      // Product legal documents now live on the app site.
      { source: '/legal', destination: `${appUrl}/legal`, permanent: true },
      { source: '/legal/:path*', destination: `${appUrl}/legal`, permanent: true },
      { source: '/terms', destination: `${appUrl}/legal/terms`, permanent: true },
      { source: '/privacy', destination: `${appUrl}/legal/privacy`, permanent: true },
      { source: '/policies', destination: `${appUrl}/legal`, permanent: true },
      { source: '/policies/:path*', destination: `${appUrl}/legal/:path*`, permanent: true },
    ]
  },
}

module.exports = nextConfig
