/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { BrowserCrypto } from '@/lib/browserCrypto';
import { PasswordStrengthIndicator } from '@/utils/helperUI';
import { useSignupMutation } from '@/utils/mutations';
import { RegisterValidationSchema } from '@/utils/validators';
import { useFormik } from 'formik';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import RegisterLoader from '../loaders/RegistrationLoader';



// Step-by-step form logic and animations
export default function RegisterForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const signupMutation = useSignupMutation();
  
  // Create refs outside of useMemo
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  
  // Use the refs in useMemo
  const stepRefs = useMemo(() => [
    step1Ref,
    step2Ref,
    step3Ref
  ], []);

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: RegisterValidationSchema[currentStep],
    validateOnChange: true,
    validateOnBlur: true,    
    onSubmit: async (values) => {
      if (currentStep < 2) {
        // Move to next step
        setCurrentStep(currentStep + 1);
      } else {
        // Generate encryption salt for the new user
        const encryptionSalt = BrowserCrypto.generateSalt();
        
        // Submit the form with all required data
        const { confirmPassword, ...signupData } = values;
        
        signupMutation.mutate({
          ...signupData,
          encryptionSalt
        });
      }
    },
  });
    // Auto-focus on first input of current step, but only on desktop
  useEffect(() => {
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    
    // Only auto-focus on desktop devices
    if (!isMobileDevice) {
      setTimeout(() => {
        const currentStepElement = stepRefs[currentStep].current;
        if (currentStepElement) {
          const firstInput = currentStepElement.querySelector('input');
          if (firstInput) {
            firstInput.focus();
          }
        }
      }, 300);
    }
  }, [currentStep, stepRefs]);
  
  // Animation variants
  const containerVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0 },
  };
  
  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  const isDisabled = () : boolean => {
   return signupMutation.isPending ||
   (currentStep === 0 && (
     !formik.values.firstName ||
     !formik.values.lastName ||
     !!formik.errors.firstName ||
     !!formik.errors.lastName
   )) ||
   (currentStep === 1 && (
     !formik.values.email ||
     !!formik.errors.email
   )) ||
   (currentStep === 2 && (
     !formik.values.password ||
     !formik.values.confirmPassword ||
     !!formik.errors.password ||
     !!formik.errors.confirmPassword
   ));
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-4 mt-11">
        <div className="w-full max-w-md">
          {/* Progress indicator */}
          <div className="flex items-center justify-between mb-8">
            {[0, 1, 2].map((step) => (
              <div key={step} className="flex flex-col items-center mr-2">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    currentStep === step
                      ? 'border-indigo-500 bg-indigo-500/20 text-white'
                      : currentStep > step
                      ? 'border-indigo-500 bg-indigo-500 text-white'
                      : 'border-gray-600 bg-gray-800 text-gray-400'
                  } transition-all duration-300 ease-in-out`}
                >
                  {currentStep > step ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  ) : (
                    <span>{step + 1}</span>
                  )}
                </div>
                <span className={`mt-2 text-xs ${
                  currentStep >= step ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  {step === 0 ? 'Name' : step === 1 ? 'Email' : 'Password'}
                </span>
              </div>
            ))}
            
            {/* Progress lines between circles */}
            {[0, 1].map((step) => (
              <div 
                key={`line-${step}`}
                className={`flex-1 h-0.5 mx-2 ${
                  currentStep > step ? 'bg-indigo-500' : 'bg-gray-600'
                } transition-all duration-300 ease-in-out`}
              ></div>
            ))}
          </div>
          
          {/* Card */}
          <div className="bg-black/20 rounded-xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="px-8 pt-8 pb-4">
              <h1 className="text-3xl font-bold text-white mb-2">Create account</h1>
              <p className="text-gray-400">
                {currentStep === 0 && "Let's get started with your information"}
                {currentStep === 1 && "Please provide your email address"}
                {currentStep === 2 && "Create a secure password for your account"}
              </p>
            </div>
            
            {/* Form Error Alert */}
            {signupMutation.isError && (
              <div className="mx-8 mb-4 bg-red-900/30 border border-red-500 text-red-300 px-4 py-3 rounded-lg">
                <p>{signupMutation.error.message || 'An error occurred during signup'}</p>
              </div>
            )}
            
            {/* Form */}
            <form onSubmit={formik.handleSubmit} className="px-8 pb-8">
              <div className="relative " style={{ minHeight: '240px' }}>
                <AnimatePresence mode="wait">
                  {/* Step 1: First Name and Last Name */}
                  {currentStep === 0 && (
                    <motion.div
                      key="step-1"
                      ref={stepRefs[0]}
                      variants={containerVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="w-full"
                    >
                      <motion.div variants={itemVariants} className="mb-6">
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                          First Name
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          {...formik.getFieldProps('firstName')}
                        />
                        {formik.touched.firstName && formik.errors.firstName ? (
                          <div className="mt-1 text-sm text-red-400">{formik.errors.firstName}</div>
                        ) : null}
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="mb-6">
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          placeholder="Doe"
                          className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          {...formik.getFieldProps('lastName')}
                        />
                        {formik.touched.lastName && formik.errors.lastName ? (
                          <div className="mt-1 text-sm text-red-400">{formik.errors.lastName}</div>
                        ) : null}
                      </motion.div>
                    </motion.div>
                  )}
                  
                  {/* Step 2: Email */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step-2"
                      ref={stepRefs[1]}
                      variants={containerVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="w-full"
                    >
                      <motion.div variants={itemVariants} className="mb-6">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          {...formik.getFieldProps('email')}
                        />
                        {formik.touched.email && formik.errors.email ? (
                          <div className="mt-1 text-sm text-red-400">{formik.errors.email}</div>
                        ) : null}
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="text-sm text-gray-400 mb-6">
                        <p>{`We'll send a verification code to this email to confirm it belongs to you.`}</p>
                      </motion.div>
                    </motion.div>
                  )}
                  
                  {/* Step 3: Password */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step-3"
                      ref={stepRefs[2]}
                      variants={containerVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="w-full"
                    >
                      <motion.div variants={itemVariants} className="mb-6">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            {...formik.getFieldProps('password')}
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                                <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                              </svg>
                            )}
                          </button>
                        </div>
                        {formik.touched.password && formik.errors.password ? (
                          <div className="mt-1 text-sm text-red-400">{formik.errors.password}</div>
                        ) : null}
                        
                        {/* Password strength indicator */}
                        {formik.values.password && <PasswordStrengthIndicator password={formik.values.password} />}
                      </motion.div>
                      
                      <motion.div variants={itemVariants} className="mb-6">
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            {...formik.getFieldProps('confirmPassword')}
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                                <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                              </svg>
                            )}
                          </button>
                        </div>
                        {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
                          <div className="mt-1 text-sm text-red-400">{formik.errors.confirmPassword}</div>
                        ) : null}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8">
                {currentStep > 0 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-4 py-2 font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    <span className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                      </svg>
                      Back
                    </span>
                  </button>
                ) : (
                  <div></div>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isDisabled()}
                  className="bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/50 text-white font-medium py-3 px-6 rounded-lg transition-all duration-150 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {signupMutation.isPending ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : currentStep < 2 ? (
                    <>
                      Next
                      <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </>
                  ) : (
                    'Create Account'
                  )}
                </motion.button>
              </div>
            </form>
          </div>
          
          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
                Sign in
              </Link>
            </p>
            
            <p className="mt-4 text-xs text-gray-500">
              By creating an account, you agree to our{' '}
              <Link href="/terms" className="text-gray-400 hover:text-gray-300">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-gray-400 hover:text-gray-300">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
        {
          signupMutation.isPending && (
            <RegisterLoader />
          )
        }
    </>
  );
}