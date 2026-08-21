import React, { useState } from 'react';
import { InputField } from '../components/InputField';
import { User, Coins, UserPlus, Lock, Phone, Mail, Gift } from 'lucide-react';

interface SignUpPageProps {
  onSignUp: (formData: any) => Promise<void>;
  onNavigateToLogin: () => void;
  loading: boolean;
  error: string | null;
  initialInviteCode?: string;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({
  onSignUp,
  onNavigateToLogin,
  loading,
  error,
  initialInviteCode = 'Rzup1W',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile: '',
    inviteCode: initialInviteCode,
  });

  const [validationError, setValidationError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) return setValidationError('Full Name is required');
    if (!formData.email.trim()) return setValidationError('Email is required');
    if (!formData.mobile.trim()) return setValidationError('Mobile number is required');
    if (formData.password.length < 6) return setValidationError('Password must be at least 6 characters');
    if (formData.password !== formData.confirmPassword) return setValidationError('Passwords do not match');

    await onSignUp(formData);
  };

  return (
    <div className="min-h-screen bg-[#12121a] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#5856d6]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#5ac8fa]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[420px] bg-[#1e1e2d]/90 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative z-10 my-6">
        {/* Logo & Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-[#5856d6] to-[#5ac8fa] text-white mb-3 shadow-lg shadow-[#5856d6]/30">
            <Coins size={32} className="animate-pulse" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Paisa loooo</h1>
          <p className="text-xs text-gray-400 mt-1">Create an account & get ₹100 instant bonus!</p>
        </div>

        {/* Global Error Banner */}
        {(error || validationError) && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium text-center">
            {validationError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-1">
          <InputField
            label="Full Name"
            name="fullName"
            placeholder="e.g. Ajit Kumar"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <InputField
            label="Email Address"
            name="email"
            type="email"
            placeholder="e.g. ajit@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <InputField
            label="Mobile Number"
            name="mobile"
            type="tel"
            placeholder="10-digit mobile number"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <InputField
            label="Password (min 6 characters)"
            name="password"
            isPassword
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <InputField
            label="Confirm Password"
            name="confirmPassword"
            isPassword
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <InputField
            label="Invitation Code"
            name="inviteCode"
            placeholder="Invitation code (Optional)"
            value={formData.inviteCode}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#5856d6] to-[#5ac8fa] hover:opacity-95 shadow-lg shadow-[#5856d6]/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <UserPlus size={18} />
                <span>Sign Up & Claim ₹100</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
          Already have an account?{' '}
          <button
            onClick={onNavigateToLogin}
            className="text-[#5ac8fa] font-bold hover:underline ml-1"
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
};
