/* eslint-disable @typescript-eslint/no-unused-vars */
import withPWA from 'next-pwa';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {}, 
  serverExternalPackages: ['libsodium-wrappers-sumo'],
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb'
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https' as const,
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },
};

// Don't type this explicitly to avoid conflict with next-pwa's internal Next types
const withPWAConfig = withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
}) as (config: NextConfig) => NextConfig;

export default withPWAConfig(nextConfig);
