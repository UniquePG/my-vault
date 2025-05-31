/* eslint-disable @typescript-eslint/no-unused-vars */
import withPWA from 'next-pwa';
import type { Configuration } from 'webpack';

const nextConfig = {
  experimental: {
    serverActions: true, // ✅ correct
  },
};

// Don't type this explicitly to avoid conflict with next-pwa's internal Next types
export default withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
})(nextConfig);
