import React, { ReactNode } from 'react';
import { Metadata } from 'next';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const metadata: Metadata = {
  title: "Login | MyVault App",
  description: "Secure login into your vault.",
};


const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <>
      {children}
    </>
  );
};

export default DashboardLayout;
