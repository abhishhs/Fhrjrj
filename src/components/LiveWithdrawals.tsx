import React from 'react';
import { WithdrawalRecord } from '../types';
import { Avatar } from './Avatar';
import { ArrowUpRight } from 'lucide-react';

interface LiveWithdrawalsProps {
  withdrawals: WithdrawalRecord[];
}

export const LiveWithdrawals: React.FC<LiveWithdrawalsProps> = ({ withdrawals }) => {
  return (
    <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl mb-6">
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <h3 className="font-bold text-sm text-white tracking-wide">Live Withdrawals</h3>
        </div>
        <span className="text-[11px] text-gray-400 font-medium">Real-time payouts</span>
      </div>

      <div className="space-y-2.5">
        {withdrawals.slice(0, 5).map((item) => {
          // Format balance like ₹4,4** as specified in prompt requirement
          const amountStr = item.amount.toLocaleString('en-IN');
          const maskedAmount =
            amountStr.length > 2
              ? `₹${amountStr.substring(0, amountStr.length - 2)}**`
              : `₹${amountStr}`;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between p-2.5 rounded-xl bg-[#12121a]/60 hover:bg-[#12121a] border border-white/5 transition-all"
            >
              <div className="flex items-center gap-3">
                <Avatar initials={item.userInitials} size="sm" />
                <div>
                  <p className="text-xs font-semibold text-white flex items-center gap-1">
                    {item.userName}
                    <span className="text-[10px] text-gray-400 font-normal">
                      via {item.paymentMethod}
                    </span>
                  </p>
                  <p className="text-[10px] text-gray-400">{item.timeAgo}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                <ArrowUpRight size={12} />
                <span>{maskedAmount}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
