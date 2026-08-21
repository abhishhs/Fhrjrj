import React, { useState } from 'react';
import { User, WithdrawalRecord } from '../types';
import { LiveWithdrawals } from '../components/LiveWithdrawals';
import { Wallet, Zap, Users, CheckCircle, ArrowRight, Sparkles, Send, ShieldCheck, AlertCircle } from 'lucide-react';

interface HomePageProps {
  user: User;
  withdrawals: WithdrawalRecord[];
  onRefreshUser: (updatedUser: User) => void;
  onNavigateTab: (tab: 'earn' | 'invite' | 'withdraw') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  withdrawals,
  onRefreshUser,
  onNavigateTab,
}) => {
  const [verifyingTelegram, setVerifyingTelegram] = useState(false);
  const [telegramMessage, setTelegramMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const isTelegramJoined = user.telegramJoined || false;

  const handleVerifyTelegram = async () => {
    if (isTelegramJoined || verifyingTelegram) return;

    setVerifyingTelegram(true);
    setTelegramMessage(null);

    // Open Telegram link in new tab
    window.open('https://t.me/paisaloooo2000', '_blank');

    try {
      const res = await fetch('/api/verify-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await res.json();
      if (data.success && data.user) {
        onRefreshUser(data.user);
        setTelegramMessage({
          type: 'success',
          text: '🎉 Telegram verified! ₹1,000 bonus added to your wallet!',
        });
      } else {
        setTelegramMessage({
          type: 'error',
          text: data.message || 'Telegram verification failed.',
        });
      }
    } catch {
      setTelegramMessage({ type: 'error', text: 'Server error while verifying Telegram.' });
    } finally {
      setVerifyingTelegram(false);
    }
  };

  return (
    <div className="space-y-5 pb-24">
      {/* Total Balance Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5856d6] via-[#4d4bb8] to-[#1e1e2d] p-6 text-white shadow-2xl border border-white/10">
        {/* Glow overlay */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-[#74a0f6]/30 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-2">
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-200 flex items-center gap-1.5">
            <Sparkles size={14} className="text-amber-300" /> Total Balance
          </span>
          <span className="text-[11px] bg-white/10 px-2.5 py-1 rounded-full text-indigo-100 font-medium">
            Active User
          </span>
        </div>

        <div className="mb-4">
          <h2 className="text-4xl font-extrabold tracking-tight text-white flex items-baseline gap-1">
            ₹{user.balance.toLocaleString('en-IN')}
          </h2>
          <p className="text-xs text-indigo-200 mt-1 font-medium">
            Total earned: ₹{user.totalEarned.toLocaleString('en-IN')}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-2.5 mt-5">
          <button
            onClick={() => onNavigateTab('earn')}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 transition-all text-xs font-semibold backdrop-blur-md active:scale-95 border border-white/10"
          >
            <Zap size={18} className="mb-1 text-amber-300" />
            <span>Earn</span>
          </button>

          <button
            onClick={() => onNavigateTab('invite')}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 transition-all text-xs font-semibold backdrop-blur-md active:scale-95 border border-white/10"
          >
            <Users size={18} className="mb-1 text-cyan-300" />
            <span>Invite</span>
          </button>

          <button
            onClick={() => onNavigateTab('withdraw')}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 transition-all text-xs font-semibold backdrop-blur-md active:scale-95 border border-white/10"
          >
            <Wallet size={18} className="mb-1 text-emerald-400" />
            <span>Withdraw</span>
          </button>
        </div>
      </div>

      {/* Telegram Channel Verification Section */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Send size={18} className="text-[#0088cc]" />
            <span>Telegram Channel Join</span>
          </h3>
          <span className="text-[10px] bg-[#0088cc]/20 text-[#0088cc] font-extrabold px-2.5 py-0.5 rounded-full border border-[#0088cc]/30">
            +₹1,000 BONUS
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#12121a]/80 border border-white/5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0088cc]/20 text-[#0088cc] flex items-center justify-center shrink-0">
              <Send size={22} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Join Official Telegram</p>
              <p className="text-[11px] text-[#0088cc] font-semibold">Verify channel to claim ₹1,000</p>
            </div>
          </div>

          <button
            onClick={handleVerifyTelegram}
            disabled={isTelegramJoined || verifyingTelegram}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0 ${
              isTelegramJoined
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                : 'bg-[#0088cc] hover:bg-[#0077b3] text-white shadow-lg shadow-[#0088cc]/20 active:scale-95'
            }`}
          >
            {isTelegramJoined ? (
              <>
                <CheckCircle size={14} />
                <span>Claimed</span>
              </>
            ) : verifyingTelegram ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Join & Claim</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </div>

        {telegramMessage && (
          <div
            className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
              telegramMessage.type === 'success'
                ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/20 border-red-500/30 text-red-300'
            }`}
          >
            {telegramMessage.type === 'success' ? <ShieldCheck size={16} /> : <AlertCircle size={16} />}
            <span>{telegramMessage.text}</span>
          </div>
        )}
      </div>

      {/* Live Withdrawals Feed */}
      <LiveWithdrawals withdrawals={withdrawals} />
    </div>
  );
};
