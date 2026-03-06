import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { Eye, EyeOff, Loader2, CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';

// ==========================================
// 1️⃣ Zod Schema
// ==========================================
const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'Must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[\W_]/, 'Must contain at least one special character'),
  confirmPassword: z.string().min(1, 'Please confirm your new password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ['confirmPassword'],
});

// ==========================================
// 2️⃣ API Function
// ==========================================
const changePassword = async ({ currentPassword, newPassword }) => {
  const response = await axios.patch(
    "https://route-posts.routemisr.com/users/change-password",
    {
      password: currentPassword,
      newPassword: newPassword,
    },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('tkn')}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

// ==========================================
// 3️⃣ Password Input Component
// ==========================================
const PasswordInputField = React.forwardRef(({ label, error, ...rest }, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="flex flex-col space-y-1.5">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
        {label}
      </label>

      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          ref={ref}
          {...rest}
          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/50 ${
            error
              ? 'border-red-500 focus:border-red-500'
              : 'border-gray-200 focus:border-blue-500 dark:border-gray-700'
          }`}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && (
        <span className="text-xs text-red-500">{error}</span>
      )}
    </div>
  );
});

PasswordInputField.displayName = 'PasswordInputField';

// ==========================================
// 4️⃣ Main Component
// ==========================================
export default function ChangePasswordPage() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
  });

  const newPasswordValue = watch('newPassword', '');

  // ✅ React Query Mutation
  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,
    onSuccess: (data) => {
      localStorage.setItem('tkn', data.token);
      toast.success('Password updated successfully!');
      reset();
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || 'Failed to update password'
      );
    },
  });

  const onSubmit = (data) => {
    mutate({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-500 to-gray-300 p-4">
      <Toaster position="top-center" />

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
            <ShieldCheck className="h-6 w-6 text-blue-600" />
          </div>

          <h2 className="text-2xl font-bold">Change Password</h2>
          <p className="mt-2 text-sm text-gray-500">
            Keep your account secure by updating your password.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <PasswordInputField
            label="Current Password"
            {...register('currentPassword')}
            error={errors.currentPassword?.message}
          />

          <PasswordInputField
            label="New Password"
            {...register('newPassword')}
            error={errors.newPassword?.message}
          />

          <PasswordInputField
            label="Confirm New Password"
            {...register('confirmPassword')}
            error={errors.confirmPassword?.message}
          />

          <button
            type="submit"
            disabled={isPending}
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              'Update Password'
            )}
          </button>

        </form>
      </div>
    </div>
  );
}