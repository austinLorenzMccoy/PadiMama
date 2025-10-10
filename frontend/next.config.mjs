/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['kogireports.com', 'images.unsplash.com', 'via.placeholder.com'],
  },
}

export default nextConfig
