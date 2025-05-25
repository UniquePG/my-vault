// src/app/layout.tsx
import './globals.css';
import { ReactNode } from 'react';
import { Providers } from './providers';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'My Vault',
  description: 'Secure password manager for your digital life',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'My Vault',
  },
  icons: {
    apple: '/icons/icon-192x192.png',
  },
  applicationName: 'My Vault',
};

// ✅ Move viewport here
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
