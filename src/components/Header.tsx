import React from 'react';
import { MoreVertical, Wallet, Coins } from 'lucide-react';

interface HeaderProps {
  balance: number;
  onOpenMenu: () => void;
  onWithdrawClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ balance, onOpenMenu, onWithdrawClick }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#12121a]/90 backdrop-blur-md border-b border-white/10 px-4 py-3.5 flex items-center justify-between max-w-[450px] mx-auto">
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#5856d6] to-[#74a0f6] flex items-center justify-center text-white shadow-lg shadow-[#5856d6]/20">
          <Coins size={18} className="animate-pulse" />
        </div>
        <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-indigo-200 to-[#74a0f6] bg-clip-text text-transparent">
          Paisa loooo
        </span>
      </div>

      {/* Right Controls: Balance + Menu */}
      <div className="flex items-center gap-2">
        {/* Balance Button */}
        <button
          onClick={onWithdrawClick}
          className="flex items-center gap-1.5 bg-[#1e1e2d] hover:bg-[#28283e] border border-[#5856d6]/40 px-3 py-1.5 rounded-full text-white font-bold text-xs shadow-md transition-all active:scale-95"
        >
          <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Wallet size={11} />
          </div>
          <span className="text-emerald-400">₹{balance.toLocaleString('en-IN')}</span>
        </button>

        {/* 3 Dots Menu */}
        <button
          onClick={onOpenMenu}
          className="p-2 rounded-full bg-[#1e1e2d] hover:bg-white/10 text-gray-300 hover:text-white transition-colors border border-white/10"
          aria-label="Menu"
        >
          <MoreVertical size={18} />
        </button>
      </div>
    </header>
  );
};
