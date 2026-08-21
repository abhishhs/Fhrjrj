import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import { createServer as createViteServer } from 'vite';
import { db } from './src/lib/db.js';
import { hashPassword, comparePassword, generateToken, verifyToken } from './src/lib/auth.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Middleware to authenticate JWT
  const authMiddleware = (req: any, res: any, next: any) => {
    let token = req.cookies.token;
    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }

    const user = db.getUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    req.user = user;
    next();
  };

  // Safe user formatting helper (hides password)
  const formatUser = (user: any) => {
    const { password, ...safeUser } = user;
    return safeUser;
  };

  // --- API ROUTES ---

  // Register
  app.post('/api/register', async (req, res) => {
    try {
      const { fullName, email, password, confirmPassword, mobile, inviteCode } = req.body;

      if (!fullName || !email || !password || !mobile) {
        return res.status(400).json({ success: false, message: 'All required fields must be provided' });
      }

      if (password.length < 6) {
        return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
      }

      if (confirmPassword && password !== confirmPassword) {
        return res.status(400).json({ success: false, message: 'Passwords do not match' });
      }

      if (db.getUserByEmail(email)) {
        return res.status(400).json({ success: false, message: 'Email is already registered' });
      }

      if (db.getUserByMobile(mobile)) {
        return res.status(400).json({ success: false, message: 'Mobile number is already registered' });
      }

      const passwordHash = await hashPassword(password);
      const { user, referrerBonusGiven } = db.createUser({
        fullName,
        email,
        passwordHash,
        mobile,
        usedInviteCode: inviteCode || 'Rzup1W',
      });

      const token = generateToken({ userId: user.id, email: user.email });

      res.cookie('token', token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        sameSite: 'lax',
      });

      return res.json({
        success: true,
        message: referrerBonusGiven ? 'Registration successful! Referrer earned ₹200 bonus.' : 'Registration successful!',
        token,
        user: formatUser(user),
      });
    } catch (err: any) {
      console.error('Registration Error:', err);
      return res.status(500).json({ success: false, message: 'Server error during registration' });
    }
  });

  // Login
  app.post('/api/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
      }

      const user = db.getUserByEmail(email);
      if (!user) {
        return res.status(400).json({ success: false, message: 'Invalid email or password' });
      }

      const isMatch = await comparePassword(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, message: 'Invalid email or password' });
      }

      const token = generateToken({ userId: user.id, email: user.email });

      res.cookie('token', token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: 'lax',
      });

      return res.json({
        success: true,
        token,
        user: formatUser(user),
      });
    } catch (err: any) {
      console.error('Login Error:', err);
      return res.status(500).json({ success: false, message: 'Server error during login' });
    }
  });

  // Current User
  app.get('/api/me', (req, res) => {
    let token = req.cookies.token;
    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not authenticated' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }

    const user = db.getUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    return res.json({
      success: true,
      user: formatUser(user),
    });
  });

  // Logout
  app.post('/api/logout', (req, res) => {
    res.clearCookie('token');
    return res.json({ success: true, message: 'Logged out successfully' });
  });

  // Leaderboard (Top 5 users)
  app.get('/api/leaderboard', (req, res) => {
    try {
      const leaderboard = db.getLeaderboard();
      return res.json({ success: true, leaderboard: leaderboard.slice(0, 5) });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Failed to fetch leaderboard' });
    }
  });

  // Recent Live Withdrawals
  app.get('/api/live-withdrawals', (req, res) => {
    try {
      const withdrawals = db.getRecentWithdrawals();
      return res.json({ success: true, withdrawals });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Failed to fetch withdrawals' });
    }
  });

  // Telegram Channel Verification
  app.post('/api/verify-telegram', authMiddleware, (req: any, res: any) => {
    try {
      const user = req.user;
      if (user.telegramJoined) {
        return res.status(400).json({ success: false, message: 'Telegram bonus already claimed!' });
      }

      const updatedUser = db.updateUser(user.id, {
        telegramJoined: true,
        balance: user.balance + 1000,
        totalEarned: user.totalEarned + 1000,
      });

      return res.json({
        success: true,
        message: 'Telegram verified! ₹1,000 bonus added to your account.',
        user: formatUser(updatedUser),
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Telegram verification failed' });
    }
  });

  // Start Ad Task
  app.post('/api/tasks/start-ad', authMiddleware, (req: any, res: any) => {
    try {
      const { taskId } = req.body;
      const user = req.user;

      if (!taskId) {
        return res.status(400).json({ success: false, message: 'Task ID is required' });
      }

      const updatedUser = db.updateUser(user.id, {
        adStartTimestamp: Date.now(),
      });

      return res.json({
        success: true,
        message: 'Ad watch timer started',
        redirectUrl: 'https://abhishek-smart-ai.ai.studio',
        adStartTimestamp: Date.now(),
        user: formatUser(updatedUser),
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Failed to start ad task' });
    }
  });

  // Watch Ad Task Complete (60-second timer validation)
  app.post('/api/tasks/watch-ad', authMiddleware, (req: any, res: any) => {
    try {
      const { taskId, rewardAmount = 50, taskNumber = 1 } = req.body;
      const user = req.user;

      if (!taskId) {
        return res.status(400).json({ success: false, message: 'Task ID is required' });
      }

      const claimed = user.claimedAds || [];
      if (claimed.includes(taskId)) {
        return res.status(400).json({ success: false, message: 'This ad task has already been claimed!' });
      }

      // Check adStartTimestamp
      const startTime = user.adStartTimestamp || 0;
      if (!startTime) {
        return res.status(400).json({ success: false, message: 'Please click "Watch Ad" to start the timer first!' });
      }

      const now = Date.now();
      const elapsedSeconds = Math.floor((now - startTime) / 1000);
      const REQUIRED_SECONDS = 60;

      if (elapsedSeconds < REQUIRED_SECONDS) {
        const remaining = REQUIRED_SECONDS - elapsedSeconds;
        return res.status(400).json({
          success: false,
          message: `Please watch the ad for at least 60 seconds! (${remaining}s remaining)`,
          remainingSeconds: remaining,
        });
      }

      // Calculation for next unlocked task
      const currentUnlocked = user.tasksUnlocked || 1;
      const nextUnlocked = taskNumber >= currentUnlocked ? taskNumber + 1 : currentUnlocked;
      const newClaimedAds = [...claimed, taskId];

      const updatedUser = db.updateUser(user.id, {
        balance: user.balance + rewardAmount,
        totalEarned: user.totalEarned + rewardAmount,
        claimedAds: newClaimedAds,
        tasksUnlocked: Math.min(nextUnlocked, 8),
        adStartTimestamp: 0, // Reset
      });

      return res.json({
        success: true,
        message: `Task completed! ₹${rewardAmount} added and Task #${nextUnlocked <= 8 ? nextUnlocked : 8} unlocked!`,
        rewardAmount,
        user: formatUser(updatedUser),
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Failed to complete ad task' });
    }
  });

  // Seed Dummy Data Route
  app.get('/api/seed', (req, res) => {
    try {
      const users = db.getUsers();
      const withdrawals = db.getRecentWithdrawals();
      return res.json({
        success: true,
        message: `Database contains ${users.length} users and ${withdrawals.length} live withdrawal records.`,
        usersCount: users.length,
        withdrawalsCount: withdrawals.length,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Seed status error' });
    }
  });

  // Admin Database Inspection Route
  app.get('/api/admin/db', (req, res) => {
    try {
      const users = db.getUsers().map((u) => ({
        id: u.id,
        fullName: u.fullName,
        mobile: u.mobile,
        email: u.email,
        inviteCode: u.inviteCode,
        balance: u.balance,
        totalEarned: u.totalEarned,
        referralCount: u.referralCount,
        referredCount: u.referredCount,
        tasksUnlocked: u.tasksUnlocked,
        claimedAdsCount: u.claimedAds ? u.claimedAds.length : 0,
        telegramJoined: u.telegramJoined,
        createdAt: u.createdAt,
      }));
      const withdrawals = db.getRecentWithdrawals();
      return res.json({
        success: true,
        summary: {
          totalUsers: users.length,
          totalWithdrawals: withdrawals.length,
        },
        users,
        withdrawals,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Database inspection error' });
    }
  });

  // Claim Task (General/Legacy)
  app.post('/api/task/claim', authMiddleware, (req: any, res: any) => {
    try {
      const { taskId, rewardAmount } = req.body;
      const user = req.user;

      if (!taskId || !rewardAmount) {
        return res.status(400).json({ success: false, message: 'Task ID and reward amount required' });
      }

      const completed = user.completedTasks || [];
      if (completed.includes(taskId)) {
        return res.status(400).json({ success: false, message: 'Task already claimed' });
      }

      const newBalance = user.balance + rewardAmount;
      const newTotalEarned = user.totalEarned + rewardAmount;
      const newTasks = [...completed, taskId];

      const updatedUser = db.updateUser(user.id, {
        balance: newBalance,
        totalEarned: newTotalEarned,
        completedTasks: newTasks,
      });

      return res.json({
        success: true,
        message: `Claimed ₹${rewardAmount} successfully!`,
        rewardAmount,
        user: formatUser(updatedUser),
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Task claim failed' });
    }
  });

  // Process Withdrawal
  app.post('/api/withdraw', authMiddleware, (req: any, res: any) => {
    try {
      const { amount, paymentMethod, upiOrWallet } = req.body;
      const userId = req.user.id;

      if (!amount || amount < 2000) {
        return res.status(400).json({ success: false, message: 'Minimum withdrawal amount is ₹2,000' });
      }

      if (!paymentMethod) {
        return res.status(400).json({ success: false, message: 'Please select a payment method' });
      }

      const result = db.addWithdrawal(userId, amount, paymentMethod, upiOrWallet);

      if (!result.success) {
        return res.status(400).json(result);
      }

      const updatedUser = db.getUserById(userId);

      return res.json({
        success: true,
        message: 'Withdrawal request submitted successfully!',
        withdrawal: result.withdrawal,
        user: formatUser(updatedUser),
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Withdrawal failed' });
    }
  });

  // Catch-all API 404
  app.all('/api/*', (req, res) => {
    res.status(404).json({ success: false, message: 'API route not found' });
  });

  // --- VITE MIDDLEWARE / STATIC SERVE ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
