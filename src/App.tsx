import React, { useState, useEffect } from 'react';
import { User, WithdrawalRecord, LeaderboardUser } from './types';
import { Header } from './components/Header';
import { BottomNav, TabType } from './components/BottomNav';
import { MenuModal } from './components/MenuModal';

import { SignUpPage } from './pages/SignUpPage';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { EarnPage } from './pages/EarnPage';
import { TopPage } from './pages/TopPage';
import { InvitePage } from './pages/InvitePage';
import { WithdrawPage } from './pages/WithdrawPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('/auth/login');
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const [withdrawals, setWithdrawals] = useState<WithdrawalRecord[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);

  // Check URL query for invite code e.g. ?ref=Rzup1W
  const [initialInviteCode, setInitialInviteCode] = useState<string>('Rzup1W');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) setInitialInviteCode(ref);

      // Check current pathname
      const path = window.location.pathname;
      if (path === '/auth/signup') {
        setCurrentRoute('/auth/signup');
      } else if (path === '/auth/login') {
        setCurrentRoute('/auth/login');
      }
    }
  }, []);

  // Fetch current session and live data
  useEffect(() => {
    fetchSession();
    fetchLiveWithdrawals();
    fetchLeaderboard();
  }, []);

  const fetchSession = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/me');
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        setCurrentRoute('/dashboard/home');
      } else {
        setUser(null);
        if (currentRoute.startsWith('/dashboard')) {
          setCurrentRoute('/auth/login');
        }
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchLiveWithdrawals = async () => {
    try {
      const res = await fetch('/api/live-withdrawals');
      const data = await res.json();
      if (data.success && data.withdrawals) {
        setWithdrawals(data.withdrawals);
      }
    } catch (e) {
      console.error('Failed to fetch live withdrawals:', e);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      if (data.success && data.leaderboard) {
        setLeaderboard(data.leaderboard);
      }
    } catch (e) {
      console.error('Failed to fetch leaderboard:', e);
    }
  };

  const handleSignUp = async (formData: any) => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!data.success) {
        setAuthError(data.message || 'Registration failed');
        return;
      }

      setUser(data.user);
      setCurrentRoute('/dashboard/home');
      setActiveTab('home');
      fetchLeaderboard();
    } catch {
      setAuthError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!data.success) {
        setAuthError(data.message || 'Login failed');
        return;
      }

      setUser(data.user);
      setCurrentRoute('/dashboard/home');
      setActiveTab('home');
    } catch {
      setAuthError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } catch {}
    setUser(null);
    setCurrentRoute('/auth/login');
  };

  const handleClaimTask = async (taskId: string, rewardAmount: number) => {
    try {
      const res = await fetch('/api/task/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId, rewardAmount }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        fetchLeaderboard();
      }
    } catch (err) {
      console.error('Claim task failed:', err);
    }
  };

  const handleWithdraw = async (amount: number, paymentMethod: string, upiOrWallet: string) => {
    const res = await fetch('/api/withdraw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, paymentMethod, upiOrWallet }),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.message || 'Withdrawal failed');
    }

    setUser(data.user);
    fetchLiveWithdrawals();
    fetchLeaderboard();
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  if (loading && !user && currentRoute.startsWith('/dashboard')) {
    return (
      <div className="min-h-screen bg-[#12121a] text-white flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-[#5856d6] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs text-gray-400 font-medium">Loading Paisa loooo...</p>
      </div>
    );
  }

  // Auth pages view
  if (currentRoute === '/auth/signup' || (!user && currentRoute === '/auth/signup')) {
    return (
      <div className="bg-black min-h-screen flex justify-center">
        <div className="w-full max-w-[450px] min-h-screen bg-[#12121a]">
          <SignUpPage
            onSignUp={handleSignUp}
            onNavigateToLogin={() => {
              setAuthError(null);
              setCurrentRoute('/auth/login');
            }}
            loading={loading}
            error={authError}
            initialInviteCode={initialInviteCode}
          />
        </div>
      </div>
    );
  }

  if (currentRoute === '/auth/login' || (!user && !currentRoute.startsWith('/dashboard'))) {
    return (
      <div className="bg-black min-h-screen flex justify-center">
        <div className="w-full max-w-[450px] min-h-screen bg-[#12121a]">
          <LoginPage
            onLogin={handleLogin}
            onNavigateToSignUp={() => {
              setAuthError(null);
              setCurrentRoute('/auth/signup');
            }}
            loading={loading}
            error={authError}
          />
        </div>
      </div>
    );
  }

  // Dashboard layout view
  return (
    <div className="bg-black min-h-screen flex justify-center selection:bg-[#5856d6] selection:text-white">
      <div className="w-full max-w-[450px] min-h-screen bg-[#12121a] text-white relative shadow-2xl flex flex-col">
        {/* Top Header */}
        <Header
          balance={user?.balance || 100}
          onOpenMenu={() => setMenuOpen(true)}
          onWithdrawClick={() => setActiveTab('withdraw')}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-4 overflow-y-auto">
          {activeTab === 'home' && (
            <HomePage
              user={user!}
              withdrawals={withdrawals}
              onRefreshUser={(updatedUser) => {
                setUser(updatedUser);
                fetchLeaderboard();
              }}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'earn' && (
            <EarnPage
              user={user!}
              onRefreshUser={(updatedUser) => {
                setUser(updatedUser);
                fetchLeaderboard();
              }}
            />
          )}

          {activeTab === 'top' && <TopPage leaderboard={leaderboard} />}

          {activeTab === 'invite' && <InvitePage user={user!} />}

          {activeTab === 'withdraw' && (
            <WithdrawPage
              user={user!}
              withdrawals={withdrawals}
              onWithdraw={handleWithdraw}
            />
          )}
        </main>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />

        {/* User Settings Modal */}
        <MenuModal
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          user={user}
          onLogout={handleLogout}
        />
      </div>
    </div>
  );
}
