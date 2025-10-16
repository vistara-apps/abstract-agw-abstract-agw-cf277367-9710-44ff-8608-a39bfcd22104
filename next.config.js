/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    return config;
  },
  // Disable type checking during production build
  typescript: {
    ignoreBuildErrors: true,
  },
  // Disable eslint during production build
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;