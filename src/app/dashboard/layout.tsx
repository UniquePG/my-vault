import React, { ReactNode } from 'react';
import AuthGuard from '@/utils/AuthGuard';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <AuthGuard>
      {children}
    </AuthGuard>
  );
};

export default DashboardLayout;
