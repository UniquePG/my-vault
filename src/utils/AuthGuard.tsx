// components/AuthGuard.tsx
'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getDataFromLocalStorage } from './localStorageServices';

interface AuthGuardProps {
  children: React.ReactNode;
}

const isTokenExpired = (token: string): boolean => {
  try {
    const payloadBase64 = token.split('.')[1];
    const payload = JSON.parse(atob(payloadBase64));
    const exp = payload.exp;
    return Date.now() >= exp * 1000;
  } catch (err) {
    console.log('Error decoding token', err);
    return true;
  }
};

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = getDataFromLocalStorage<string>('token');

    if (!token || isTokenExpired(token)) {
      setIsAuthenticated(false);
      if (pathname !== '/login') {
        router.replace('/login');
      }
    } else {
      setIsAuthenticated(true);
    }
  }, [router, pathname]);

  if (isAuthenticated === null) {
    return (
      <div className="flex justify-center items-center h-screen text-white">
        Checking authentication...
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : null;
};

export default AuthGuard;
