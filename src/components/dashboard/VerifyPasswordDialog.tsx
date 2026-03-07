/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useVerifyPasswordMutation } from '@/utils/mutations';
import * as Dialog from '@radix-ui/react-dialog';
import { useFormik } from 'formik';
import { Eye, EyeOff, X } from 'lucide-react';
import { useState } from 'react';
import * as Yup from 'yup';

interface VerifyPasswordDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: (encPassword: string) => void;
}

const validationSchema = Yup.object({
  password: Yup.string().required('Password is required')
});

export default function VerifyPasswordDialog({ isOpen, onClose, onVerified }: VerifyPasswordDialogProps) {
  const [showPassword, setShowPassword] = useState(false);
  const verifyMutation = useVerifyPasswordMutation();
  
  const formik = useFormik({
    initialValues: {
      password: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const result = await verifyMutation.mutateAsync(values.password);
        // console.log("verifyresult", result);
        if (result?.code === 1 && result?.data?.userEncPassword && result?.data?.verified) {
          onVerified(values.password);
          formik.resetForm();
        }
      } catch (error: any) {        
        formik.setFieldError('password', error.response?.data?.message || 'Please enter the correct password');
      }
    },
  });
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => {
      if (!open) {
        formik.resetForm();
        onClose();
      }
    }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-xl shadow-2xl w-full max-w-md p-6 z-50">
          <div className="flex justify-between items-center mb-4">
            <Dialog.Title className="text-xl font-semibold text-white">
              Verify Password
            </Dialog.Title>
            <Dialog.Close asChild>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={formik.handleSubmit}>
            <div className="space-y-4">
              <p className="text-gray-400">
                Please enter your master password to view the password.
              </p>

              <div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent pr-10"
                    placeholder="Enter your master password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="mt-2 text-sm text-red-400">{formik.errors.password}</p>
                )}
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    formik.resetForm();
                    onClose();
                  }}
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={verifyMutation.isPending || !formik.values.password || !formik.isValid}
                  className="bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/50 text-white font-medium px-6 py-2 rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {verifyMutation.isPending ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Verifying...
                    </>
                  ) : (
                    "Verify"
                  )}
                </button>
              </div>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
