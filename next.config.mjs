/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // basePath removed for custom domain support
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
