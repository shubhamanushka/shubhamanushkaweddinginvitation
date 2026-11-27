
  /** @type {import('next').NextConfig} */
  const repoName = 'shubhamanushkaweddinginvitation'
  const nextConfig = {
      output: 'export',
    allowedDevOrigins: ['192.168.0.159'],
    devIndicators: false,
    typescript: {
      ignoreBuildErrors: true,
      
    },
    images: {
      unoptimized: true,
    },
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          ],
        },
      ]
    },
  }

  export default nextConfig

