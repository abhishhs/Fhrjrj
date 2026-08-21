import React from 'react';

interface AvatarProps {
  initials: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ initials, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm font-semibold',
    lg: 'w-12 h-12 text-base font-bold',
    xl: 'w-16 h-16 text-lg font-extrabold',
  };

  // Generate deterministic gradient background based on initials
  const gradients = [
    'from-purple-600 to-indigo-600',
    'from-blue-600 to-cyan-500',
    'from-emerald-500 to-teal-600',
    'from-pink-500 to-rose-600',
    'from-amber-500 to-orange-600',
    'from-violet-600 to-purple-800',
  ];

  const charCode = (initials.charCodeAt(0) || 65) + (initials.charCodeAt(1) || 65);
  const bgGradient = gradients[charCode % gradients.length];

  return (
    <div
      className={`rounded-full bg-gradient-to-br ${bgGradient} text-white flex items-center justify-center shadow-sm shrink-0 border border-white/10 ${sizeClasses[size]} ${className}`}
    >
      {initials.toUpperCase()}
    </div>
  );
};
