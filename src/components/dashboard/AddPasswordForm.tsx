/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { BrowserCrypto } from "@/lib/browserCrypto";
import { AppContext } from "@/store/AppContext";
import { useAddVaultItemMutation, useUpdateVaultItemMutation } from "@/utils/mutations";
import { useFormik } from "formik";
import { Eye, EyeOff, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { toast } from "react-hot-toast";
import * as Yup from "yup";
import { VaultItemType } from "../../../types/Types";
import CommonLoader from "../loaders/CommonLoader";

interface AddPasswordFormProps {
  onClose: () => void;
  itemToEdit?: VaultItemType;
}

const categories = [
  { id: "email", label: "Email" },
  { id: "financial", label: "Financial" },
  { id: "social", label: "Social" },
  { id: "developer", label: "Developer" },
  { id: "entertainment", label: "Entertainment" },
];

const validationSchema = Yup.object({
  name: Yup.string().required("Title is required"),
  emailOrUsername: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
  url: Yup.string().url("Please enter a valid URL").nullable(),
  category: Yup.string()
    .oneOf(
      categories.map((cat) => cat.id),
      "Please select a valid category"
    ),
  notes: Yup.string(),
});

const AddPasswordForm: React.FC<AddPasswordFormProps> = ({ onClose, itemToEdit }) => {
  const [showPassword, setShowPassword] = useState(false);
  const addVaultItemMutation = useAddVaultItemMutation();
  const updateVaultItemMutation = useUpdateVaultItemMutation();
  const router = useRouter();
  const isEditMode = !!itemToEdit;
  const { user } = useContext(AppContext);

  // console.log("user", user);

  const formik = useFormik({
    initialValues: {
      name: itemToEdit?.title || "",
      emailOrUsername: itemToEdit?.username || "",
      password: "",
      url: itemToEdit?.url || "",
      category: itemToEdit?.category || "none",
      notes: itemToEdit?.notes || "",
    },
    validationSchema,
    onSubmit: async (values) => {      
      try {
        if (!user?.encryptionKey || !user?.encryptionSalt) {
          throw new Error("Missing encryption credentials");
        }
        
        // Encrypt only the password using the derived encryption key
        const encryptedPassword = await BrowserCrypto.encryptData(
          values.password,
          user.encryptionKey,
          user.encryptionSalt
        );

        const payload = {
          title: values.name,
          emailOrUsername: values.emailOrUsername,
          password: encryptedPassword,
          url: values.url,
          notes: values.notes,
          category: values.category,
        };

        if (isEditMode && itemToEdit?._id) {
          await updateVaultItemMutation.mutateAsync({
            data: {...payload, id: itemToEdit._id, },
          });
          toast.success("Password updated successfully!");
        } else {
          await addVaultItemMutation.mutateAsync(payload);
          toast.success("Password added successfully!");
        }

        router.refresh();
        onClose();
      } catch (error: any) {
        toast.error(error.message || "Something went wrong!");
      }
    },
  });

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto add_form_scrollbar_hide">
        <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-xl shadow-2xl w-full max-w-lg relative max-h-[90vh] overflow-y-auto add_form_scrollbar_hide">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-400" />
          </button>          {/* Header */}
          <div className="px-6 pt-6 pb-4">
            <h2 className="text-2xl font-bold text-white">
              {isEditMode ? "Edit Password" : "Add New Password"}
            </h2>
            <p className="text-gray-400 mt-1">
              {isEditMode
                ? "Update your stored password details"
                : "Securely store your passwords in your vault"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="px-6 pb-6">
            <div className="space-y-4">
              {/* Title Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Title
                </label>
                <input
                  id="name"
                  type="text"
                  {...formik.getFieldProps("name")}
                  className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., Gmail Account"
                />
                {formik.touched.name && formik.errors.name ? (
                  <div className="mt-1 text-sm text-red-400">
                    {formik.errors.name}
                  </div>
                ) : null}
              </div>

              {/* Category Field */}
              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Category
                </label>
                <select
                  id="category"
                  {...formik.getFieldProps("category")}
                  className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {formik.touched.category && formik.errors.category ? (
                  <div className="mt-1 text-sm text-red-400">
                    {formik.errors.category}
                  </div>
                ) : null}
              </div>

              {/* Username/Email Field */}
              <div>
                <label
                  htmlFor="emailOrUsername"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Username or Email
                </label>
                <input
                  id="emailOrUsername"
                  type="text"
                  {...formik.getFieldProps("emailOrUsername")}
                  className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., john@example.com"
                />
                {formik.touched.emailOrUsername &&
                formik.errors.emailOrUsername ? (
                  <div className="mt-1 text-sm text-red-400">
                    {formik.errors.emailOrUsername}
                  </div>
                ) : null}
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...formik.getFieldProps("password")}
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password ? (
                  <div className="mt-1 text-sm text-red-400">
                    {formik.errors.password}
                  </div>
                ) : null}
              </div>

              {/* URL Field */}
              <div>
                <label
                  htmlFor="url"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Website URL (optional)
                </label>
                <input
                  id="url"
                  type="url"
                  {...formik.getFieldProps("url")}
                  className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="https://example.com"
                />
                {formik.touched.url && formik.errors.url ? (
                  <div className="mt-1 text-sm text-red-400">
                    {formik.errors.url}
                  </div>
                ) : null}
              </div>

              {/* Notes Field */}
              <div>
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Notes (optional)
                </label>
                <textarea
                  id="notes"
                  {...formik.getFieldProps("notes")}
                  className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  placeholder="Add any additional notes..."
                  rows={3}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  addVaultItemMutation.isPending ||
                  updateVaultItemMutation.isPending ||
                  !formik.isValid ||
                  !formik.dirty
                }
                className="bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/50 text-white font-medium px-6 py-2 rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {addVaultItemMutation.isPending || updateVaultItemMutation.isPending ? (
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
                    {isEditMode ? "Updating..." : "Saving..."}
                  </>
                ) : (
                  isEditMode ? "Update Password" : "Save Password"
                )}          </button>
            </div>
          </form>
        </div>
      </div>

      {(addVaultItemMutation.isPending || updateVaultItemMutation.isPending) && (
        <CommonLoader />
      )}
    </>
  );
};

export default AddPasswordForm;
