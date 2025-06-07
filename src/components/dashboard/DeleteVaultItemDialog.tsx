/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useVerifyPasswordMutation } from '@/utils/mutations';
import * as Dialog from '@radix-ui/react-dialog';
import { useFormik } from 'formik';
import { AlertTriangle, Eye, EyeOff, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import * as Yup from 'yup';

interface DeleteVaultItemDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDelete: () => void;
  itemTitle: string;
}

const validationSchema = Yup.object({
  password: Yup.string().required('Master password is required'),
});

export default function DeleteVaultItemDialog({ 
  isOpen, 
  onClose, 
  onConfirmDelete,
  itemTitle 
}: DeleteVaultItemDialogProps) {
  const [showPassword, setShowPassword] = useState(false);
  const verifyPasswordMutation = useVerifyPasswordMutation();

  const formik = useFormik({
    initialValues: {
      password: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const result = await verifyPasswordMutation.mutateAsync(values.password);

        if (result.code === 1) {
          onConfirmDelete();
          formik.resetForm();
          onClose();
        } else {
          toast.error(result.message || 'Invalid master password');
        }
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to verify password');
      }
    },
  });

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  const isSubmitting = verifyPasswordMutation.isPending || formik.isSubmitting;

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-xl shadow-2xl w-full max-w-md p-6 z-50 focus:outline-none">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-red-500/10 mt-0.5">
                <AlertTriangle className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <Dialog.Title className="text-xl font-semibold text-white">
                  Delete Vault Item
                </Dialog.Title>
                <p className="text-gray-400 mt-1">
                  {`Are you sure you want to delete "${itemTitle}"? This action cannot be undone.`}
                </p>
              </div>
            </div>
            <Dialog.Close asChild>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">
                Confirm Master Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="block w-full rounded-lg border-0 bg-gray-700/30 py-2.5 px-4 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 pr-10"
                  placeholder="Enter your master password"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="mt-1.5 text-sm text-red-400">{formik.errors.password}</p>
              )}
            </div>

            <div className="flex justify-end space-x-3 mt-8">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !formik.isValid}
                className="bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-500/50 text-white font-medium px-6 py-2 rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                {isSubmitting ? "Deleting..." : "Delete Item"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
