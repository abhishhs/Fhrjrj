package com.paisaloooo.app.data;

import android.content.Context;
import android.content.SharedPreferences;
import com.paisaloooo.app.models.AdTask;
import com.paisaloooo.app.models.LeaderboardUser;
import com.paisaloooo.app.models.User;
import com.paisaloooo.app.models.WithdrawalRecord;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class UserManager {
    private static final String PREF_NAME = "paisa_loooo_prefs";
    private static UserManager instance;
    private final SharedPreferences prefs;

    private User currentUser;
    private final List<WithdrawalRecord> liveWithdrawals = new ArrayList<>();
    private final List<AdTask> adTasks = new ArrayList<>();
    private final List<LeaderboardUser> leaderboard = new ArrayList<>();

    private UserManager(Context context) {
        prefs = context.getApplicationContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        loadUser();
        initTasks();
        initLiveWithdrawals();
        initLeaderboard();
    }

    public static synchronized UserManager getInstance(Context context) {
        if (instance == null) {
            instance = new UserManager(context);
        }
        return instance;
    }

    private void loadUser() {
        currentUser = new User();
        currentUser.setId(prefs.getString("user_id", "user_" + System.currentTimeMillis()));
        currentUser.setFullName(prefs.getString("user_name", "Paisa User"));
        currentUser.setEmail(prefs.getString("user_email", "user@paisaloooo.com"));
        currentUser.setMobile(prefs.getString("user_mobile", "9876543210"));
        currentUser.setBalance(prefs.getLong("user_balance", 100)); // Default ₹100 bonus
        currentUser.setTotalEarned(prefs.getLong("user_total_earned", 100));
        currentUser.setInviteCode(prefs.getString("user_invite_code", "PZ" + (1000 + (int)(Math.random() * 9000))));
        currentUser.setReferralCount(prefs.getInt("user_ref_count", 0));
        currentUser.setTelegramJoined(prefs.getBoolean("user_telegram_joined", false));
        currentUser.setTasksUnlocked(prefs.getInt("user_tasks_unlocked", 1));

        Set<String> claimedSet = prefs.getStringSet("user_claimed_ads", new HashSet<>());
        currentUser.setClaimedAds(new ArrayList<>(claimedSet));
    }

    public void saveUser() {
        if (currentUser == null) return;
        SharedPreferences.Editor editor = prefs.edit();
        editor.putString("user_id", currentUser.getId());
        editor.putString("user_name", currentUser.getFullName());
        editor.putString("user_email", currentUser.getEmail());
        editor.putString("user_mobile", currentUser.getMobile());
        editor.putLong("user_balance", currentUser.getBalance());
        editor.putLong("user_total_earned", currentUser.getTotalEarned());
        editor.putString("user_invite_code", currentUser.getInviteCode());
        editor.putInt("user_ref_count", currentUser.getReferralCount());
        editor.putBoolean("user_telegram_joined", currentUser.isTelegramJoined());
        editor.putInt("user_tasks_unlocked", currentUser.getTasksUnlocked());

        Set<String> set = new HashSet<>(currentUser.getClaimedAds());
        editor.putStringSet("user_claimed_ads", set);
        editor.apply();
    }

    private void initTasks() {
        adTasks.clear();
        adTasks.add(new AdTask("task_1", 1, "Task #1 (Video Ad)", 50));
        adTasks.add(new AdTask("task_2", 2, "Task #2 (Ad Offer)", 100));
        adTasks.add(new AdTask("task_3", 3, "Task #3 (Ad Watch)", 150));
        adTasks.add(new AdTask("task_4", 4, "Task #4 (Survey Ad)", 200));
        adTasks.add(new AdTask("task_5", 5, "Task #5 (Video Bonus)", 250));
        adTasks.add(new AdTask("task_6", 6, "Task #6 (Sponsored)", 300));
        adTasks.add(new AdTask("task_7", 7, "Task #7 (Super Ad)", 400));
        adTasks.add(new AdTask("task_8", 8, "Task #8 (Mega Reward)", 500));
    }

    private void initLiveWithdrawals() {
        liveWithdrawals.clear();
        liveWithdrawals.add(new WithdrawalRecord("w1", "Rahul V***", 2000, "UPI", "Just now", "SUCCESS"));
        liveWithdrawals.add(new WithdrawalRecord("w2", "Amit K***", 2500, "PhonePe", "1m ago", "SUCCESS"));
        liveWithdrawals.add(new WithdrawalRecord("w3", "Priya S***", 2000, "Paytm", "2m ago", "SUCCESS"));
        liveWithdrawals.add(new WithdrawalRecord("w4", "Deepak M***", 3000, "Google Pay", "4m ago", "SUCCESS"));
        liveWithdrawals.add(new WithdrawalRecord("w5", "Sunil G***", 2000, "Bank Transfer", "6m ago", "SUCCESS"));
    }

    private void initLeaderboard() {
        leaderboard.clear();
        leaderboard.add(new LeaderboardUser(1, "1", "Satish Kumar", "Sa***h ku**r", "SK", 5400, "₹5**0", 18, 2));
        leaderboard.add(new LeaderboardUser(2, "2", "Rahul Verma", "Ra**l ve**a", "RV", 4400, "₹4**0", 14, 1));
        leaderboard.add(new LeaderboardUser(3, "3", "Amit Kumar", "Am*t ku**r", "AK", 3800, "₹3**0", 12, 1));
        leaderboard.add(new LeaderboardUser(4, "4", "Suraj Kumar", "Su**j ku**r", "SK", 2900, "₹2**0", 9, 0));
        leaderboard.add(new LeaderboardUser(5, "5", "Priya Sharma", "Pr**a sh**a", "PS", 2200, "₹2**0", 6, 0));
    }

    public User getUser() { return currentUser; }
    public List<AdTask> getAdTasks() { return adTasks; }
    public List<WithdrawalRecord> getLiveWithdrawals() { return liveWithdrawals; }
    public List<LeaderboardUser> getLeaderboard() { return leaderboard; }

    public boolean claimTelegramBonus() {
        if (!currentUser.isTelegramJoined()) {
            currentUser.setTelegramJoined(true);
            currentUser.setBalance(currentUser.getBalance() + 1000);
            currentUser.setTotalEarned(currentUser.getTotalEarned() + 1000);
            saveUser();
            return true;
        }
        return false;
    }

    public boolean claimAdTask(String taskId, long reward, int taskNum) {
        if (!currentUser.getClaimedAds().contains(taskId)) {
            currentUser.getClaimedAds().add(taskId);
            currentUser.setBalance(currentUser.getBalance() + reward);
            currentUser.setTotalEarned(currentUser.getTotalEarned() + reward);
            if (taskNum >= currentUser.getTasksUnlocked() && currentUser.getTasksUnlocked() < 8) {
                currentUser.setTasksUnlocked(taskNum + 1);
            }
            saveUser();
            return true;
        }
        return false;
    }

    public boolean addReferral() {
        currentUser.setReferralCount(currentUser.getReferralCount() + 1);
        currentUser.setBalance(currentUser.getBalance() + 200);
        currentUser.setTotalEarned(currentUser.getTotalEarned() + 200);
        saveUser();
        return true;
    }

    public boolean withdraw(long amount, String paymentMethod, String details) {
        if (currentUser.getBalance() >= amount && amount >= 2000) {
            currentUser.setBalance(currentUser.getBalance() - amount);
            saveUser();
            liveWithdrawals.add(0, new WithdrawalRecord("w_" + System.currentTimeMillis(),
                    currentUser.getFullName().substring(0, Math.min(currentUser.getFullName().length(), 4)) + "***",
                    amount, paymentMethod, "Just now", "SUCCESS"));
            return true;
        }
        return false;
    }

    public void updateUserProfile(String name, String email, String mobile) {
        currentUser.setFullName(name);
        currentUser.setEmail(email);
        currentUser.setMobile(mobile);
        saveUser();
    }
}
