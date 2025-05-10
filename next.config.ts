import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  plugins: [import('tailwind-scrollbar-hide')],

  /* config options here */
  // webpack: (config, { isServer }) => {
  //   if (!isServer) {
  //     // Prevent errors when client-side bundles try to import node.js core modules
  //     config.resolve.fallback = {
  //       fs: false,
  //       path: false,
  //       os: false,
  //       crypto: false,
  //       util: false,
  //     };
  //   }
  //   return config;
  // },
};

export default nextConfig;
