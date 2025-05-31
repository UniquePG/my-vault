// components/AuthGuard.tsx
'use client';

import { useRouter } from 'next/navigation';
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getDataFromLocalStorage<string>('token'); // change key if needed

    if (!token || isTokenExpired(token)) {
      getDataFromLocalStorage('token'); 
      router.replace('/login');
      setLoading(false);
    } else {
      setLoading(false);
      router.replace('/dashboard'); // or wherever you want to redirect authenticated users
    }
  }, [router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-white">
        Checking authentication...
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthGuard;
