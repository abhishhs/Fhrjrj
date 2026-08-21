import React, { useState } from 'react';
import { InputField } from '../components/InputField';
import { Coins, LogIn } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
  onNavigateToSignUp: () => void;
  loading: boolean;
  error: string | null;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLogin,
  onNavigateToSignUp,
  loading,
  error,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return setValidationError('Email is required');
    if (!password) return setValidationError('Password is required');

    await onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-[#12121a] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#5856d6]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#5ac8fa]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[420px] bg-[#1e1e2d]/90 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative z-10">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3.5 rounded-2xl bg-gradient-to-tr from-[#5856d6] to-[#5ac8fa] text-white mb-3 shadow-lg shadow-[#5856d6]/30">
            <Coins size={36} className="animate-pulse" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Paisa loooo</h1>
          <p className="text-xs text-gray-400 mt-1">Welcome back! Log in to access your wallet</p>
        </div>

        {/* Global Error Banner */}
        {(error || validationError) && (
          <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium text-center">
            {validationError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-2">
          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setValidationError('');
            }}
            required
          />

          <InputField
            label="Password"
            isPassword
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setValidationError('');
            }}
            required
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
                <LogIn size={18} />
                <span>Log In</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-gray-400">
          Don't have an account?{' '}
          <button
            onClick={onNavigateToSignUp}
            className="text-[#5ac8fa] font-bold hover:underline ml-1"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};
