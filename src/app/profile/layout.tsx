import AuthGuard from '@/utils/AuthGuard';
import React, { ReactNode } from 'react';

interface ProfileLayoutProps {
  children: ReactNode;
}

const ProfileLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <AuthGuard>
      {children}
    </AuthGuard>
  );
};

export default ProfileLayout;
