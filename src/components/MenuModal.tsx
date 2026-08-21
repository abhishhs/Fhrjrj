import React, { useState } from 'react';
import { X, LogOut, ShieldCheck, Globe, HelpCircle, Copy, Check, Database, Eye } from 'lucide-react';
import { User } from '../types';
import { Avatar } from './Avatar';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogout: () => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose, user, onLogout }) => {
  const [copied, setCopied] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [showDbInspector, setShowDbInspector] = useState(false);
  const [dbData, setDbData] = useState<any>(null);
  const [loadingDb, setLoadingDb] = useState(false);

  if (!isOpen) return null;

  const handleFetchDb = async () => {
    setLoadingDb(true);
    try {
      const res = await fetch('/api/admin/db');
      const data = await res.json();
      setDbData(data);
      setShowDbInspector(true);
    } catch {
      alert('Error fetching database records.');
    } finally {
      setLoadingDb(false);
    }
  };

  const initials = user?.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2)
    : 'U';

  const handleCopyCode = () => {
    if (user?.inviteCode) {
      navigator.clipboard.writeText(user.inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-[#1e1e2d] border border-white/10 w-full max-w-[440px] rounded-t-3xl sm:rounded-3xl overflow-hidden text-white shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#12121a]/50 shrink-0">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            {showDbInspector ? 'Database Inspector' : 'User Settings'}
          </h3>
          <button
            onClick={() => {
              if (showDbInspector) {
                setShowDbInspector(false);
              } else {
                onClose();
              }
            }}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Database Inspector View */}
        {showDbInspector ? (
          <div className="p-5 overflow-y-auto space-y-4 text-xs">
            <div className="flex items-center justify-between bg-[#12121a] p-3 rounded-xl border border-white/10">
              <div>
                <p className="text-gray-400 font-semibold">Total Users</p>
                <p className="text-lg font-bold text-emerald-400">{dbData?.summary?.totalUsers || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 font-semibold">Live Withdrawals</p>
                <p className="text-lg font-bold text-[#74a0f6]">{dbData?.summary?.totalWithdrawals || 0}</p>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-300 mb-2 flex items-center justify-between">
                <span>Database Users List</span>
                <span className="text-[10px] text-gray-400 font-mono">/api/admin/db</span>
              </h4>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {dbData?.users?.map((u: any) => (
                  <div key={u.id} className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <div className="flex items-center justify-between font-bold text-white">
                      <span>{u.fullName}</span>
                      <span className="text-emerald-400">₹{u.balance}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>Mobile: {u.mobile}</span>
                      <span>Code: <code className="text-[#74a0f6]">{u.inviteCode}</code></span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-gray-500">
                      <span>Tasks Unlocked: #{u.tasksUnlocked}</span>
                      <span>Refers: {u.referralCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowDbInspector(false)}
              className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors"
            >
              Back to Settings
            </button>
          </div>
        ) : (
          <div className="overflow-y-auto">
            {/* User Card */}
            {user ? (
              <div className="p-6 border-b border-white/10 bg-gradient-to-b from-[#5856d6]/10 to-transparent">
                <div className="flex items-center gap-4">
                  <Avatar initials={initials} size="lg" />
                  <div className="flex-1 overflow-hidden">
                    <h4 className="font-bold text-lg text-white truncate">{user.fullName}</h4>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">Mobile: {user.mobile}</p>
                  </div>
                </div>

                {/* Invite Code Pill */}
                <div className="mt-4 bg-[#12121a]/80 border border-white/10 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Your Referral Code</p>
                    <p className="text-sm font-mono font-bold text-[#74a0f6]">{user.inviteCode}</p>
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="flex items-center gap-1 text-xs bg-[#5856d6]/20 text-[#74a0f6] hover:bg-[#5856d6]/40 px-3 py-1.5 rounded-lg transition-colors font-medium"
                  >
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center text-gray-400">Not logged in</div>
            )}

            {/* Menu Items */}
            <div className="p-4 space-y-1">
              <button
                onClick={handleFetchDb}
                disabled={loadingDb}
                className="w-full p-3 rounded-xl bg-[#5856d6]/20 hover:bg-[#5856d6]/30 text-[#74a0f6] border border-[#5856d6]/30 flex items-center justify-between text-sm font-bold transition-all"
              >
                <div className="flex items-center gap-3">
                  <Database size={18} className="text-[#5ac8fa]" />
                  <span>Inspect Database</span>
                </div>
                {loadingDb ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Eye size={16} />
                )}
              </button>

              <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm font-medium text-gray-200">
                  <Globe size={18} className="text-[#74a0f6]" />
                  <span>Language</span>
                </div>
                <div className="flex items-center gap-1 bg-[#12121a] p-1 rounded-lg text-xs">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-2 py-0.5 rounded ${language === 'en' ? 'bg-[#5856d6] text-white' : 'text-gray-400'}`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('hi')}
                    className={`px-2 py-0.5 rounded ${language === 'hi' ? 'bg-[#5856d6] text-white' : 'text-gray-400'}`}
                  >
                    हिंदी
                  </button>
                </div>
              </div>

              <button
                onClick={() => alert('Terms & Conditions: Paisa loooo guarantees quick processing of valid referrals and social rewards. Minimum withdrawal threshold is ₹2,000.')}
                className="w-full p-3 rounded-xl hover:bg-white/5 flex items-center gap-3 text-sm font-medium text-gray-200 transition-colors"
              >
                <ShieldCheck size={18} className="text-purple-400" />
                <span>Terms & Privacy Policy</span>
              </button>

              <button
                onClick={() => alert('Support line: support@paisaloooo.icks.top or Telegram @paisaloooo_help')}
                className="w-full p-3 rounded-xl hover:bg-white/5 flex items-center gap-3 text-sm font-medium text-gray-200 transition-colors"
              >
                <HelpCircle size={18} className="text-cyan-400" />
                <span>Help & Support</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="w-full p-3 mt-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center gap-2 text-sm font-bold transition-colors border border-red-500/20"
              >
                <LogOut size={18} />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
