'use client';

import { useCreateCategoryMutation } from '@/hooks/useCategories';
import * as Dialog from '@radix-ui/react-dialog';
import { useFormik } from 'formik';
import { FolderPlus, X } from 'lucide-react';
import * as Yup from 'yup';

interface CreateCategoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const validationSchema = Yup.object({
  categoryName: Yup.string()
    .required('Category name is required')
    .min(2, 'Category name must be at least 2 characters')
    .max(50, 'Category name must be less than 50 characters'),
  icon: Yup.string()
    .max(10, 'Icon must be less than 10 characters'),
});

export default function CreateCategoryDialog({ isOpen, onClose }: CreateCategoryDialogProps) {
  const createCategoryMutation = useCreateCategoryMutation();

  const formik = useFormik({
    initialValues: {
      categoryName: '',
      icon: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await createCategoryMutation.mutateAsync({
          categoryName: values.categoryName,
          icon: values.icon || undefined,
        });
        formik.resetForm();
        onClose();
      } catch (error) {
        // Error is handled by the mutation's onError callback
      console.log("error", error)
      }
    },
  });

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  const isSubmitting = createCategoryMutation.isPending || formik.isSubmitting;

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-xl shadow-2xl w-full max-w-md p-6 z-50 focus:outline-none">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-500/10">
                <FolderPlus className="h-6 w-6 text-indigo-400" />
              </div>
              <Dialog.Title className="text-xl font-semibold text-white">
                Create New Category
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-5">
            {/* Category Name Field */}
            <div>
              <label htmlFor="categoryName" className="block text-sm font-medium text-gray-300 mb-1.5">
                Category Name *
              </label>
              <input
                id="categoryName"
                name="categoryName"
                type="text"
                value={formik.values.categoryName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="block w-full rounded-lg border-0 bg-gray-700/30 py-2.5 px-4 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                placeholder="e.g., Bank Accounts, Social Media"
                disabled={isSubmitting}
              />
              {formik.touched.categoryName && formik.errors.categoryName && (
                <p className="mt-1.5 text-sm text-red-400">{formik.errors.categoryName}</p>
              )}
            </div>

            {/* Icon Field */}
            <div>
              <label htmlFor="icon" className="block text-sm font-medium text-gray-300 mb-1.5">
                Icon (Optional)
              </label>
              <input
                id="icon"
                name="icon"
                type="text"
                value={formik.values.icon}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="block w-full rounded-lg border-0 bg-gray-700/30 py-2.5 px-4 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                placeholder="e.g., 🏦, 📧, 💳"
                disabled={isSubmitting}
                maxLength={10}
              />
              <p className="mt-1.5 text-xs text-gray-400">
                Enter an emoji or icon to represent this category
              </p>
              {formik.touched.icon && formik.errors.icon && (
                <p className="mt-1.5 text-sm text-red-400">{formik.errors.icon}</p>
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
                className="bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/50 text-white font-medium px-6 py-2 rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {isSubmitting ? (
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
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Creating...
                  </>
                ) : (
                  "Create Category"
                )}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

