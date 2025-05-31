 
'use client';

import axiosClient from '@/lib/axios';
import { BrowserCrypto } from '@/lib/browserCrypto';
import { OtpData, useApp } from '@/store/AppContext';
import { CountdownTimer, OtpInput } from '@/utils/helperUI';
import { VerifyOtpRequest } from '@/utils/interfaces';
import { getDataFromLocalStorage, removeDataFromLocalStorage, setDataToLocalStorage } from '@/utils/localStorageServices';
import { useMutation } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CommonLoader from '../loaders/CommonLoader';


// Main OTP Verification Component
const VerifyOtp = () => {
  const {setUser} = useApp();
  const router = useRouter();
  // const [otpData.email, setotpData.email] = useState(email);
  const [otpValue, setOtpValue] = useState('');
  const [isTimerExpired, setIsTimerExpired] = useState(false);
  const [error, setError] = useState('');

  const [storedOtpData, setStoredOtpData] = useState<OtpData | null>(null);

  // Fetch from localStorage after hydration
  useEffect(() => {
    const otpData = getDataFromLocalStorage<OtpData>('otpData');
    setStoredOtpData(otpData);
  }, []);

  // console.log("otpdataaa", getDataFromLocalStorage('otpData'));
  

  // Handle OTP verification
  const verifyMutation = useMutation({
    mutationFn: async (data: VerifyOtpRequest) => {
      const response = await axiosClient.post('/auth/verify-otp', data);

      if (response.data.code !== 1) {
        throw new Error(response.data.message || 'Failed to verify OTP');
      }
      
      return response.data.data
    },      
    onSuccess: async (data) => {
      if (data.user.otpVerified) {
        // Store token if provided
        if (data.token) {
          // // console.log("otpverifiedpassword", storedOtpData, data);
          
          // Generate encryption key from password
          const encryptionKey = await BrowserCrypto.generateEncryptionKey(
            storedOtpData?.password || '',
            data.user.encryptionSalt
          );
          // console.log("passwordEncKeyy", encryptionKey);
          // Store user data with encryption key
          const userData = {
            ...data.user,
            password: storedOtpData?.password,
            encryptionKey,
          };

          setUser(userData);
           setDataToLocalStorage('token', data.token);
           setDataToLocalStorage('user', userData);
          removeDataFromLocalStorage('otpData');
          router.replace('/dashboard');
        }
      }
    },
    onError: (error: Error) => {
      setError(error.message || 'Invalid OTP. Please try again.');
      setOtpValue('');
    },
  });

  // Handle resend OTP
  const resendMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/auth/resend-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: storedOtpData?.email }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to resend OTP');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsTimerExpired(false);
      setError('');
    },
    onError: (error: Error) => {
      setError(error.message || 'Failed to resend OTP. Please try again.');
    },
  });

  const handleVerify = () => {
    if (!storedOtpData?.email) {
      setError('Email is required');
      return;
    }
    
    if (!otpValue || otpValue.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    
    setError('');
    verifyMutation.mutate({ email: storedOtpData?.email, otp: otpValue });
  };

  const handleResend = () => {
    if (!storedOtpData?.email) {
      setError('Email is required');
      return;
    }
    
    resendMutation.mutate();
  };


  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-900" suppressHydrationWarning>
        <motion.div 
          className="bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-300">Verify Your Email</h1>
            <p className="text-gray-300 mt-2">
              {`We've sent a verification code to`}
              <br />
              <span className="font-medium">
                {storedOtpData?.email ? (
                  storedOtpData.email
                ) : (
                  <span className="inline-block h-5 w-36 rounded bg-gray-300 animate-pulse" />
                )}
              </span>
            </p>
          </div>

          {/* {!email && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={otpData.email}
                onChange={handleEmailChange}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
                required
              />
            </div>
          )} */}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Enter Verification Code
            </label>
            <OtpInput length={6} onComplete={setOtpValue} />
          </div>

          {error && (
            <motion.div 
              className="mb-4 p-3 bg-red-50 text-red-500 rounded-md text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.div>
          )}

          <motion.button
            className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition-colors"
            onClick={handleVerify}
            disabled={verifyMutation.isPending}
            whileTap={{ scale: 0.98 }}
          >
            {verifyMutation.isPending ? 'Verifying...' : 'Verify Code'}
          </motion.button>

          <div className="mt-6 text-center">
            {isTimerExpired ? (
              <motion.button
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                onClick={handleResend}
                disabled={resendMutation.isPending}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {resendMutation.isPending ? 'Sending...' : 'Resend Code'}
              </motion.button>
            ) : (
              <div className="text-sm text-gray-600">
                {`Didn't receive a code? `}
                <CountdownTimer 
                  initialSeconds={30} 
                  onExpire={() => setIsTimerExpired(true)} 
                />
              </div>
            )}
          </div>

          <div className="mt-4 text-center">
            <Link 
              href="/login" 
              className="text-sm text-gray-300 hover:text-blue-600"
            >
              Back to Login
            </Link>
          </div>
        </motion.div>
      </div>
    {
      verifyMutation.isPending && (
        <CommonLoader />
      )
    }
    </>
  );
};

export default VerifyOtp;