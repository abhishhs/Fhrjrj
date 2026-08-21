import React, { useState } from 'react';
import { User, WithdrawalRecord } from '../types';
import { LiveWithdrawals } from '../components/LiveWithdrawals';
import { Wallet, AlertCircle, CheckCircle2, ChevronRight, Building, Smartphone, CreditCard } from 'lucide-react';

interface WithdrawPageProps {
  user: User;
  withdrawals: WithdrawalRecord[];
  onWithdraw: (amount: number, paymentMethod: string, upiOrWallet: string) => Promise<void>;
}

export const WithdrawPage: React.FC<WithdrawPageProps> = ({ user, withdrawals, onWithdraw }) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('UPI');
  const [upiOrWallet, setUpiOrWallet] = useState<string>('');
  const [withdrawAmount, setWithdrawAmount] = useState<number>(2000);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const isEligible = user.balance >= 2000;

  const paymentMethods = [
    { id: 'UPI', label: 'UPI', icon: Smartphone },
    { id: 'PhonePe', label: 'PhonePe', icon: Smartphone },
    { id: 'Paytm', label: 'Paytm', icon: Smartphone },
    { id: 'Google Pay', label: 'Google Pay', icon: Smartphone },
    { id: 'Bank Transfer', label: 'Bank Transfer', icon: Building },
    { id: 'USDT (TRC20)', label: 'USDT (TRC20)', icon: CreditCard },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEligible) {
      setMessage({ type: 'error', text: 'Minimum withdrawal amount is ₹2,000' });
      return;
    }

    if (!upiOrWallet.trim()) {
      setMessage({
        type: 'error',
        text: `Please enter your valid ${selectedMethod} details`,
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      await onWithdraw(withdrawAmount, selectedMethod, upiOrWallet);
      setMessage({
        type: 'success',
        text: `Withdrawal request of ₹${withdrawAmount} via ${selectedMethod} submitted successfully!`,
      });
      setUpiOrWallet('');
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err.message || 'Withdrawal request failed',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 pb-24">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Wallet className="text-[#5ac8fa]" size={24} />
            <span>Withdraw Cash</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Minimum withdrawal: ₹2,000</p>
        </div>
      </div>

      {/* Balance Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5856d6] via-[#4d4bb8] to-[#1e1e2d] p-6 text-white shadow-2xl border border-white/10 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">
          Your Available Balance
        </span>
        <h3 className="text-4xl font-extrabold text-white mt-1">
          ₹{user.balance.toLocaleString('en-IN')}
        </h3>

        {!isEligible ? (
          <div className="mt-4 p-3 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-200 text-xs font-semibold flex items-center justify-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>The minimum withdrawal amount is ₹2,000. Keep earning!</span>
          </div>
        ) : (
          <div className="mt-4 p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 text-xs font-semibold flex items-center justify-center gap-2">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>You are eligible to withdraw cash!</span>
          </div>
        )}
      </div>

      {/* Country Selector Card */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🇮🇳</span>
          <div>
            <p className="text-xs font-bold text-white">Country / Region</p>
            <p className="text-[11px] text-gray-400">India (INR ₹)</p>
          </div>
        </div>
        <span className="text-xs text-[#74a0f6] font-bold">Selected</span>
      </div>

      {/* Notification Banner */}
      {message && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center gap-2 animate-in fade-in ${
            message.type === 'success'
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
              : 'bg-red-500/20 border-red-500/40 text-red-300'
          }`}
        >
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Payment Method Selector Grid */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl space-y-3">
        <label className="block text-xs font-bold text-gray-300">Select Payment Method</label>
        <div className="grid grid-cols-3 gap-2.5">
          {paymentMethods.map((method) => {
            const isSelected = selectedMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setSelectedMethod(method.id)}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#5856d6]/20 border-[#5856d6] text-[#74a0f6] font-bold shadow-md'
                    : 'bg-[#12121a]/60 border-white/5 text-gray-400 hover:text-white'
                }`}
              >
                <method.icon size={18} />
                <span className="text-[11px] leading-tight">{method.label}</span>
              </button>
            );
          })}
        </div>

        {/* Details Input Form */}
        <form onSubmit={handleSubmit} className="mt-4 pt-3 border-t border-white/10 space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Enter {selectedMethod} Details
            </label>
            <input
              type="text"
              placeholder={
                selectedMethod === 'Bank Transfer'
                  ? 'Enter Account No. & IFSC Code'
                  : selectedMethod === 'USDT (TRC20)'
                  ? 'Enter USDT Wallet Address'
                  : `Enter your ${selectedMethod} Mobile/UPI ID`
              }
              value={upiOrWallet}
              onChange={(e) => setUpiOrWallet(e.target.value)}
              className="w-full bg-[#12121a] border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 outline-none focus:border-[#5856d6]"
            />
          </div>

          <button
            type="submit"
            disabled={!isEligible || loading}
            className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
              isEligible
                ? 'bg-gradient-to-r from-[#5856d6] to-[#5ac8fa] hover:opacity-95 shadow-[#5856d6]/30 active:scale-[0.98]'
                : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5'
            }`}
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span>Withdraw ₹{withdrawAmount.toLocaleString('en-IN')}</span>
            )}
          </button>
        </form>
      </div>

      {/* Users who received their withdrawals */}
      <LiveWithdrawals withdrawals={withdrawals} />
    </div>
  );
};
