import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  isPassword?: boolean;
  error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  isPassword = false,
  error,
  type = 'text',
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="w-full mb-4">
      <label className="block text-xs font-medium text-gray-300 mb-1.5 ml-1">
        {label}
      </label>
      <div className="relative">
        <input
          type={inputType}
          className={`w-full bg-[#1e1e2d]/80 border ${
            error ? 'border-red-500' : 'border-white/10 focus:border-[#5856d6]'
          } rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#5856d6]/30 backdrop-blur-md ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-400 mt-1 ml-1">{error}</p>}
    </div>
  );
};
