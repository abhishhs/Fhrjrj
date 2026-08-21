import fs from 'fs';
import path from 'path';
import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

// Mongoose Schema Definition
const userMongooseSchema = new Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  inviteCode: { type: String, default: 'Rzup1W' },
  referrerId: { type: String, default: null },
  balance: { type: Number, default: 100 },
  totalEarned: { type: Number, default: 100 },
  referralCount: { type: Number, default: 0 },
  referredCount: { type: Number, default: 0 },
  withdrawnCount: { type: Number, default: 0 },
  tasksUnlocked: { type: Number, default: 1 },
  claimedAds: { type: [String], default: [] },
  telegramJoined: { type: Boolean, default: false },
  adStartTimestamp: { type: Number, default: 0 },
  upiId: { type: String, default: '' },
  paymentMethod: { type: String, default: '' },
  completedTasks: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

export const UserModel = mongoose.models.User || mongoose.model('User', userMongooseSchema);

// JSON File / Local Data Store for instant zero-config operations & seed
const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');

export interface DBUser {
  id: string;
  fullName: string;
  email: string;
  password: string;
  mobile: string;
  inviteCode: string;
  referrerId?: string;
  balance: number;
  totalEarned: number;
  referralCount: number;
  referredCount?: number;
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

export interface DBWithdrawal {
  id: string;
  userId: string;
  userName: string;
  userInitials: string;
  amount: number;
  paymentMethod: string;
  upiOrWallet?: string;
  status: 'completed' | 'pending';
  timeAgo: string;
  timestamp: number;
}

interface DBStructure {
  users: DBUser[];
  withdrawals: DBWithdrawal[];
}

function generateInviteCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Initial Seed Data (12 Fake Users)
const defaultSeedUsers: DBUser[] = [
  {
    id: 'u_satish',
    fullName: 'Satish Kumar',
    email: 'satish.k@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543210',
    inviteCode: 'SATISH1',
    balance: 5400,
    totalEarned: 5400,
    referralCount: 18,
    withdrawnCount: 2,
    tasksUnlocked: 8,
    claimedAds: ['task_1', 'task_2', 'task_3', 'task_4', 'task_5', 'task_6', 'task_7'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 10).toISOString(),
  },
  {
    id: 'u_rahul',
    fullName: 'Rahul Verma',
    email: 'rahul.v@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543211',
    inviteCode: 'RAHULV',
    balance: 4400,
    totalEarned: 4400,
    referralCount: 14,
    withdrawnCount: 1,
    tasksUnlocked: 7,
    claimedAds: ['task_1', 'task_2', 'task_3', 'task_4', 'task_5', 'task_6'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 8).toISOString(),
  },
  {
    id: 'u_amit',
    fullName: 'Amit Kumar',
    email: 'amit.k@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543212',
    inviteCode: 'AMITK1',
    balance: 3800,
    totalEarned: 3800,
    referralCount: 12,
    withdrawnCount: 1,
    tasksUnlocked: 6,
    claimedAds: ['task_1', 'task_2', 'task_3', 'task_4', 'task_5'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 7).toISOString(),
  },
  {
    id: 'u_neha',
    fullName: 'Neha Gupta',
    email: 'neha.g@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543216',
    inviteCode: 'NEHAG1',
    balance: 3100,
    totalEarned: 3100,
    referralCount: 10,
    withdrawnCount: 1,
    tasksUnlocked: 5,
    claimedAds: ['task_1', 'task_2', 'task_3', 'task_4'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 6).toISOString(),
  },
  {
    id: 'u_suraj',
    fullName: 'Suraj Kumar',
    email: 'suraj.k@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543213',
    inviteCode: 'SURAJK',
    balance: 2900,
    totalEarned: 2900,
    referralCount: 9,
    withdrawnCount: 0,
    tasksUnlocked: 4,
    claimedAds: ['task_1', 'task_2', 'task_3'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
  },
  {
    id: 'u_juan',
    fullName: 'Juan Dela Cruz',
    email: 'juan.dc@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543217',
    inviteCode: 'JUANDC',
    balance: 2500,
    totalEarned: 2500,
    referralCount: 7,
    withdrawnCount: 0,
    tasksUnlocked: 4,
    claimedAds: ['task_1', 'task_2', 'task_3'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 4.5).toISOString(),
  },
  {
    id: 'u_priya',
    fullName: 'Priya Sharma',
    email: 'priya.s@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543214',
    inviteCode: 'PRIYAS',
    balance: 2200,
    totalEarned: 2200,
    referralCount: 6,
    withdrawnCount: 0,
    tasksUnlocked: 3,
    claimedAds: ['task_1', 'task_2'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 4).toISOString(),
  },
  {
    id: 'u_vikram',
    fullName: 'Vikram Singh',
    email: 'vikram.s@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543218',
    inviteCode: 'VIKRAM',
    balance: 1800,
    totalEarned: 1800,
    referralCount: 4,
    withdrawnCount: 0,
    tasksUnlocked: 2,
    claimedAds: ['task_1'],
    telegramJoined: false,
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
  },
  {
    id: 'u_ananya',
    fullName: 'Ananya Roy',
    email: 'ananya.r@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543219',
    inviteCode: 'ANANYA',
    balance: 1500,
    totalEarned: 1500,
    referralCount: 3,
    withdrawnCount: 0,
    tasksUnlocked: 2,
    claimedAds: ['task_1'],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: 'u_rohit',
    fullName: 'Rohit Patel',
    email: 'rohit.p@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543220',
    inviteCode: 'ROHITP',
    balance: 1100,
    totalEarned: 1100,
    referralCount: 1,
    withdrawnCount: 0,
    tasksUnlocked: 1,
    claimedAds: [],
    telegramJoined: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
  },
  {
    id: 'u_kavita',
    fullName: 'Kavita Das',
    email: 'kavita.d@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543221',
    inviteCode: 'KAVITA',
    balance: 500,
    totalEarned: 500,
    referralCount: 0,
    withdrawnCount: 0,
    tasksUnlocked: 1,
    claimedAds: [],
    telegramJoined: false,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'u_ajit',
    fullName: 'Ajit Kumar',
    email: 'ajit@example.com',
    password: bcrypt.hashSync('password123', 10),
    mobile: '9876543215',
    inviteCode: 'Rzup1W',
    balance: 100,
    totalEarned: 100,
    referralCount: 0,
    withdrawnCount: 0,
    tasksUnlocked: 1,
    claimedAds: [],
    telegramJoined: false,
    createdAt: new Date().toISOString(),
  },
];

const defaultSeedWithdrawals: DBWithdrawal[] = [
  {
    id: 'w_1',
    userId: 'u_rahul',
    userName: 'Rahul V.',
    userInitials: 'RV',
    amount: 4400,
    paymentMethod: 'Paytm',
    status: 'completed',
    timeAgo: '15 min ago',
    timestamp: Date.now() - 900000,
  },
  {
    id: 'w_2',
    userId: 'u_satish',
    userName: 'Satish K.',
    userInitials: 'SK',
    amount: 3200,
    paymentMethod: 'Google Pay',
    status: 'completed',
    timeAgo: '32 min ago',
    timestamp: Date.now() - 1920000,
  },
  {
    id: 'w_3',
    userId: 'u_amit',
    userName: 'Amit K.',
    userInitials: 'AK',
    amount: 2500,
    paymentMethod: 'PhonePe',
    status: 'completed',
    timeAgo: '1 hour ago',
    timestamp: Date.now() - 3600000,
  },
  {
    id: 'w_4',
    userId: 'u_priya',
    userName: 'Priya S.',
    userInitials: 'PS',
    amount: 2000,
    paymentMethod: 'UPI',
    status: 'completed',
    timeAgo: '3 hours ago',
    timestamp: Date.now() - 10800000,
  },
];

function ensureDataFile(): DBStructure {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initialData: DBStructure = {
        users: defaultSeedUsers,
        withdrawals: defaultSeedWithdrawals,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
      return initialData;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw) as DBStructure;
  } catch (e) {
    console.error('Error reading DB file, resetting to seed:', e);
    return { users: defaultSeedUsers, withdrawals: defaultSeedWithdrawals };
  }
}

function saveData(data: DBStructure) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error saving DB file:', e);
  }
}

// Global DB helper interface
export const db = {
  getUsers(): DBUser[] {
    const data = ensureDataFile();
    return data.users;
  },

  getUserByEmail(email: string): DBUser | undefined {
    const users = this.getUsers();
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  getUserByMobile(mobile: string): DBUser | undefined {
    const users = this.getUsers();
    return users.find((u) => u.mobile === mobile);
  },

  getUserByInviteCode(inviteCode: string): DBUser | undefined {
    const users = this.getUsers();
    return users.find((u) => u.inviteCode.toUpperCase() === inviteCode.toUpperCase());
  },

  getUserById(id: string): DBUser | undefined {
    const users = this.getUsers();
    return users.find((u) => u.id === id);
  },

  createUser(userData: {
    fullName: string;
    email: string;
    passwordHash: string;
    mobile: string;
    usedInviteCode?: string;
  }): { user: DBUser; referrerBonusGiven: boolean } {
    const data = ensureDataFile();
    const newId = 'u_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
    const newInviteCode = generateInviteCode();

    let referrerBonusGiven = false;
    let referrerId: string | undefined = undefined;

    // Check referrer if invite code provided
    if (userData.usedInviteCode) {
      const referrer = data.users.find(
        (u) => u.inviteCode.toUpperCase() === userData.usedInviteCode?.toUpperCase()
      );
      if (referrer) {
        referrer.referralCount = (referrer.referralCount || 0) + 1;
        referrer.referredCount = (referrer.referredCount || 0) + 1;
        referrer.balance = (referrer.balance || 0) + 200;
        referrer.totalEarned = (referrer.totalEarned || 0) + 200;
        referrerBonusGiven = true;
        referrerId = referrer.id;
      }
    }

    const newUser: DBUser = {
      id: newId,
      fullName: userData.fullName,
      email: userData.email,
      password: userData.passwordHash,
      mobile: userData.mobile,
      inviteCode: newInviteCode,
      referrerId,
      balance: 100, // Initial bonus
      totalEarned: 100,
      referralCount: 0,
      referredCount: 0,
      withdrawnCount: 0,
      tasksUnlocked: 1,
      claimedAds: [],
      telegramJoined: false,
      completedTasks: [],
      createdAt: new Date().toISOString(),
    };

    data.users.push(newUser);
    saveData(data);

    return { user: newUser, referrerBonusGiven };
  },

  updateUser(id: string, updates: Partial<DBUser>): DBUser | undefined {
    const data = ensureDataFile();
    const user = data.users.find((u) => u.id === id);
    if (!user) return undefined;

    Object.assign(user, updates);
    saveData(data);
    return user;
  },

  getLeaderboard() {
    const users = this.getUsers();
    // Sort by balance descending
    const sorted = [...users].sort((a, b) => b.balance - a.balance);

    return sorted.map((user, idx) => {
      const rank = idx + 1;

      // Mask name e.g. "Satish Kumar" -> "Sa***h ku**r"
      const parts = user.fullName.trim().split(' ');
      let maskedName = user.fullName;
      if (parts.length >= 2) {
        const first = parts[0];
        const last = parts[1];
        const mFirst = first.length > 3 ? first.substring(0, 2) + '***' + first.slice(-1) : first[0] + '***';
        const mLast = last.length > 3 ? last.substring(0, 2) + '**' + last.slice(-1) : last[0] + '**';
        maskedName = `${mFirst} ${mLast}`;
      } else if (user.fullName.length > 3) {
        maskedName = user.fullName.substring(0, 2) + '***' + user.fullName.slice(-1);
      }

      // Mask balance e.g. 3800 -> "₹3**0"
      const balStr = user.balance.toString();
      const maskedBal =
        balStr.length > 2
          ? `₹${balStr[0]}**${balStr.slice(-1)}`
          : `₹${balStr}`;

      const initials = parts
        .map((p) => p[0])
        .join('')
        .toUpperCase()
        .substring(0, 2) || 'U';

      return {
        rank,
        id: user.id,
        fullName: user.fullName,
        displayName: maskedName,
        initials,
        balance: user.balance,
        displayBalance: maskedBal,
        referralCount: user.referralCount || 0,
        withdrawnCount: user.withdrawnCount || 0,
      };
    });
  },

  addWithdrawal(userId: string, amount: number, paymentMethod: string, upiOrWallet?: string): { success: boolean; message: string; withdrawal?: DBWithdrawal } {
    const data = ensureDataFile();
    const user = data.users.find((u) => u.id === userId);
    if (!user) {
      return { success: false, message: 'User not found' };
    }

    if (user.balance < 2000) {
      return { success: false, message: 'Minimum withdrawal amount is ₹2,000' };
    }

    if (user.balance < amount) {
      return { success: false, message: 'Insufficient balance' };
    }

    user.balance -= amount;
    user.withdrawnCount = (user.withdrawnCount || 0) + 1;
    user.paymentMethod = paymentMethod;
    if (upiOrWallet) user.upiId = upiOrWallet;

    const initials = user.fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const parts = user.fullName.split(' ');
    const shortName = parts.length >= 2 ? `${parts[0]} ${parts[1][0]}.` : user.fullName;

    const newWithdrawal: DBWithdrawal = {
      id: 'w_' + Date.now().toString(36),
      userId: user.id,
      userName: shortName,
      userInitials: initials,
      amount,
      paymentMethod,
      upiOrWallet,
      status: 'completed',
      timeAgo: 'Just now',
      timestamp: Date.now(),
    };

    data.withdrawals.unshift(newWithdrawal);
    saveData(data);

    return { success: true, message: 'Withdrawal successful', withdrawal: newWithdrawal };
  },

  getRecentWithdrawals(): DBWithdrawal[] {
    const data = ensureDataFile();
    return data.withdrawals.slice(0, 10);
  },
};
