export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  inviteCode: string;
  balance: number;
  totalEarned: number;
  referralCount: number;
  referredCount?: number;
  referrerId?: string;
  withdrawnCount: number;
  tasksUnlocked: number;
  claimedAds: string[];
  telegramJoined: boolean;
  adStartTimestamp?: number;
  upiId?: string;
  paymentMethod?: string;
  completedTasks?: string[];
  createdAt: string;
}

export interface WithdrawalRecord {
  id: string;
  userId: string;
  userName: string;
  userInitials: string;
  amount: number;
  paymentMethod: string;
  upiOrWallet?: string;
  status: 'completed' | 'pending' | 'rejected';
  timeAgo: string;
  timestamp: number;
}

export interface LeaderboardUser {
  rank: number;
  id: string;
  fullName: string;
  displayName: string; // e.g. Sa***h ku**r
  initials: string;
  balance: number;
  displayBalance: string; // e.g. ₹3**00
  referralCount: number;
  withdrawnCount: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}
