/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/shubhamanushkaweddinginvitation',
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
