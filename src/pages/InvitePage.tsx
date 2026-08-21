import React, { useState } from 'react';
import { User } from '../types';
import { Copy, Share2, Users, Check, Sparkles, MessageCircle, Send, Facebook } from 'lucide-react';

interface InvitePageProps {
  user: User;
}

export const InvitePage: React.FC<InvitePageProps> = ({ user }) => {
  const [copied, setCopied] = useState(false);

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://paisaloooo.icks.top';
  const inviteLink = `${baseUrl}/auth/signup?ref=${user.inviteCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Paisa loooo - Instant Cash Rewards',
        text: `Join Paisa loooo using my referral code ${user.inviteCode} and get ₹100 instant bonus!`,
        url: inviteLink,
      });
    } else {
      handleCopyLink();
    }
  };

  const totalReferred = user.referredCount !== undefined ? user.referredCount : user.referralCount || 0;
  const totalReferralEarned = totalReferred * 200;

  const socialChannels = [
    {
      name: 'WhatsApp',
      color: 'bg-[#25D366] hover:bg-[#20bd5a]',
      icon: MessageCircle,
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `Join Paisa loooo using my referral link and get ₹100 instant bonus! ${inviteLink}`
      )}`,
    },
    {
      name: 'Telegram',
      color: 'bg-[#0088cc] hover:bg-[#0077b3]',
      icon: Send,
      url: `https://t.me/share/url?url=${encodeURIComponent(
        inviteLink
      )}&text=${encodeURIComponent('Join Paisa loooo & get ₹100 bonus!')}`,
    },
    {
      name: 'Facebook',
      color: 'bg-[#1877F2] hover:bg-[#166fe5]',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(inviteLink)}`,
    },
    {
      name: 'Messenger',
      color: 'bg-[#0084FF] hover:bg-[#0077e6]',
      icon: MessageCircle,
      url: `https://www.facebook.com/dialog/send?link=${encodeURIComponent(
        inviteLink
      )}&app_id=291494419107518&redirect_uri=${encodeURIComponent(inviteLink)}`,
    },
  ];

  return (
    <div className="space-y-5 pb-24">
      {/* Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#5856d6] via-[#4d4bb8] to-[#1e1e2d] p-6 text-white shadow-2xl border border-white/10 text-center">
        <div className="inline-flex p-3 rounded-2xl bg-white/10 mb-3 backdrop-blur-md">
          <Users size={32} className="text-[#5ac8fa]" />
        </div>

        <h2 className="text-2xl font-black tracking-tight text-white">Invite Friends & Earn</h2>
        <p className="text-xs text-indigo-200 mt-1 max-w-xs mx-auto">
          Earn ₹200 instantly for every friend who signs up using your invitation link!
        </p>

        {/* Referral Earnings Counter */}
        <div className="mt-5 grid grid-cols-2 gap-3 max-w-xs mx-auto">
          <div className="p-3 rounded-2xl bg-[#12121a]/80 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Per Referral</span>
            <p className="text-2xl font-extrabold text-[#74a0f6] mt-0.5">₹200</p>
          </div>
          <div className="p-3 rounded-2xl bg-[#12121a]/80 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Referred</span>
            <p className="text-2xl font-extrabold text-emerald-400 mt-0.5">{totalReferred}</p>
          </div>
        </div>

        <div className="mt-3 text-xs font-bold text-amber-300 flex items-center justify-center gap-1">
          <Sparkles size={14} />
          <span>Total Referral Earnings: ₹{totalReferralEarned.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Invite Link Box */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl space-y-3">
        <label className="block text-xs font-bold text-gray-300">Your Invitation Link</label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={inviteLink}
            className="w-full bg-[#12121a] border border-white/10 rounded-xl px-3.5 py-3 text-xs text-[#74a0f6] font-mono outline-none"
          />
          <button
            onClick={handleCopyLink}
            className="px-4 py-3 bg-[#5856d6] hover:bg-[#4d4bb8] text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-md active:scale-95 transition-all"
          >
            {copied ? <Check size={16} className="text-green-300" /> : <Copy size={16} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Social Sharing Grid */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl space-y-3">
        <h3 className="text-xs font-bold text-gray-300">Share via Social Media</h3>
        <div className="grid grid-cols-2 gap-3">
          {socialChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-bold text-xs transition-all shadow-md active:scale-95 ${channel.color}`}
              >
                <Icon size={18} />
                <span>{channel.name}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Share & Copy Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleCopyLink}
          className="py-3.5 px-4 rounded-xl bg-[#1e1e2d] hover:bg-[#28283e] border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          <Copy size={16} />
          <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
        </button>

        <button
          onClick={handleNativeShare}
          className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#5856d6] to-[#5ac8fa] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#5856d6]/30 transition-all active:scale-95"
        >
          <Share2 size={16} />
          <span>Share Link</span>
        </button>
      </div>
    </div>
  );
};
