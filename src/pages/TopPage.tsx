import React from 'react';
import { LeaderboardUser } from '../types';
import { Avatar } from '../components/Avatar';
import { Crown, Trophy } from 'lucide-react';

interface TopPageProps {
  leaderboard: LeaderboardUser[];
}

export const TopPage: React.FC<TopPageProps> = ({ leaderboard }) => {
  // Ensure we have at least 5 slots filled
  const rank1 = leaderboard.find((u) => u.rank === 1) || {
    rank: 1,
    id: '1',
    fullName: 'Satish Kumar',
    displayName: 'Sa***h ku**r',
    initials: 'SK',
    balance: 5400,
    displayBalance: '₹5**0',
    referralCount: 18,
    withdrawnCount: 2,
  };

  const rank2 = leaderboard.find((u) => u.rank === 2) || {
    rank: 2,
    id: '2',
    fullName: 'Rahul Verma',
    displayName: 'Ra**l ve**a',
    initials: 'RV',
    balance: 4400,
    displayBalance: '₹4**0',
    referralCount: 14,
    withdrawnCount: 1,
  };

  const rank3 = leaderboard.find((u) => u.rank === 3) || {
    rank: 3,
    id: '3',
    fullName: 'Amit Kumar',
    displayName: 'Am*t ku**r',
    initials: 'AK',
    balance: 3800,
    displayBalance: '₹3**0',
    referralCount: 12,
    withdrawnCount: 1,
  };

  const remaining = leaderboard.filter((u) => u.rank > 3);

  // Fallback rank 4 & 5 if needed
  const rank4 = remaining.find((u) => u.rank === 4) || {
    rank: 4,
    id: '4',
    fullName: 'Suraj Kumar',
    displayName: 'Su**j ku**r',
    initials: 'SK',
    balance: 2900,
    displayBalance: '₹2**0',
    referralCount: 9,
    withdrawnCount: 0,
  };

  const rank5 = remaining.find((u) => u.rank === 5) || {
    rank: 5,
    id: '5',
    fullName: 'Priya Sharma',
    displayName: 'Pr**a sh**a',
    initials: 'PS',
    balance: 2200,
    displayBalance: '₹2**0',
    referralCount: 6,
    withdrawnCount: 0,
  };

  const listItems = [rank4, rank5];

  return (
    <div className="space-y-6 pb-24">
      {/* Title */}
      <div className="text-center pt-2">
        <div className="inline-flex p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-2">
          <Trophy size={28} />
        </div>
        <h2 className="text-xl font-extrabold text-white">Top Earners Leaderboard</h2>
        <p className="text-xs text-gray-400 mt-0.5">Top performing users this month</p>
      </div>

      {/* Podium Section */}
      <div className="flex items-end justify-center gap-3 pt-6 pb-2 px-2">
        {/* Rank 2 (Left) */}
        <div className="flex flex-col items-center flex-1">
          <div className="relative mb-2">
            <Avatar initials={rank2.initials} size="lg" className="border-2 border-slate-300" />
            <span className="absolute -bottom-2 -right-1 bg-slate-300 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#12121a]">
              2
            </span>
          </div>
          <p className="text-xs font-bold text-white text-center truncate max-w-[90px]">
            {rank2.displayName}
          </p>
          <p className="text-[11px] font-mono font-bold text-[#74a0f6]">
            {rank2.displayBalance}
          </p>
          <div className="w-full h-24 mt-2 bg-gradient-to-t from-slate-800 to-slate-700/60 rounded-t-2xl border-t border-slate-400/30 flex items-center justify-center text-slate-300 font-extrabold text-lg shadow-lg">
            2nd
          </div>
        </div>

        {/* Rank 1 (Center with Crown) */}
        <div className="flex flex-col items-center flex-1 -mt-4">
          <Crown size={24} className="text-amber-400 animate-bounce mb-1" />
          <div className="relative mb-2">
            <Avatar initials={rank1.initials} size="xl" className="border-2 border-amber-400 shadow-lg shadow-amber-500/30" />
            <span className="absolute -bottom-2 -right-1 bg-amber-400 text-amber-950 font-black text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#12121a]">
              1
            </span>
          </div>
          <p className="text-xs font-extrabold text-amber-300 text-center truncate max-w-[100px]">
            {rank1.displayName}
          </p>
          <p className="text-xs font-mono font-extrabold text-amber-400">
            {rank1.displayBalance}
          </p>
          <div className="w-full h-32 mt-2 bg-gradient-to-t from-amber-900/80 via-amber-700/50 to-amber-600/30 rounded-t-2xl border-t border-amber-400/50 flex items-center justify-center text-amber-300 font-black text-2xl shadow-2xl">
            1st
          </div>
        </div>

        {/* Rank 3 (Right) */}
        <div className="flex flex-col items-center flex-1">
          <div className="relative mb-2">
            <Avatar initials={rank3.initials} size="lg" className="border-2 border-amber-700" />
            <span className="absolute -bottom-2 -right-1 bg-amber-700 text-amber-100 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#12121a]">
              3
            </span>
          </div>
          <p className="text-xs font-bold text-white text-center truncate max-w-[90px]">
            {rank3.displayName}
          </p>
          <p className="text-[11px] font-mono font-bold text-[#74a0f6]">
            {rank3.displayBalance}
          </p>
          <div className="w-full h-20 mt-2 bg-gradient-to-t from-amber-950 to-amber-900/60 rounded-t-2xl border-t border-amber-700/30 flex items-center justify-center text-amber-600 font-extrabold text-lg shadow-lg">
            3rd
          </div>
        </div>
      </div>

      {/* List View for Ranks 4 & 5 */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl space-y-2.5">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
          Runners Up
        </h3>

        {listItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 rounded-xl bg-[#12121a]/70 border border-white/5"
          >
            <div className="flex items-center gap-3">
              <span className="font-extrabold text-sm text-gray-500 w-5 text-center">
                #{item.rank}
              </span>
              <Avatar initials={item.initials} size="md" />
              <div>
                <p className="text-xs font-bold text-white">{item.displayName}</p>
                <p className="text-[10px] text-gray-400 font-medium">
                  {item.withdrawnCount} withdrawals
                </p>
              </div>
            </div>

            <div className="font-mono font-bold text-sm text-[#74a0f6]">
              {item.displayBalance}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
