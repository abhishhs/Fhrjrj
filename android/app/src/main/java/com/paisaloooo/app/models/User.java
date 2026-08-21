package com.paisaloooo.app.models;

import java.util.ArrayList;
import java.util.List;

public class User {
    private String id;
    private String fullName;
    private String email;
    private String mobile;
    private long balance;
    private long totalEarned;
    private String inviteCode;
    private int referralCount;
    private boolean telegramJoined;
    private int tasksUnlocked;
    private List<String> claimedAds;
    private long adStartTimestamp;

    public User() {
        this.id = "user_" + System.currentTimeMillis();
        this.fullName = "Paisa User";
        this.email = "user@paisaloooo.com";
        this.mobile = "9876543210";
        this.balance = 100; // ₹100 Welcome Bonus
        this.totalEarned = 100;
        this.inviteCode = "PZ" + (1000 + (int)(Math.random() * 9000));
        this.referralCount = 0;
        this.telegramJoined = false;
        this.tasksUnlocked = 1;
        this.claimedAds = new ArrayList<>();
        this.adStartTimestamp = 0;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public long getBalance() { return balance; }
    public void setBalance(long balance) { this.balance = balance; }

    public long getTotalEarned() { return totalEarned; }
    public void setTotalEarned(long totalEarned) { this.totalEarned = totalEarned; }

    public String getInviteCode() { return inviteCode; }
    public void setInviteCode(String inviteCode) { this.inviteCode = inviteCode; }

    public int getReferralCount() { return referralCount; }
    public void setReferralCount(int referralCount) { this.referralCount = referralCount; }

    public boolean isTelegramJoined() { return telegramJoined; }
    public void setTelegramJoined(boolean telegramJoined) { this.telegramJoined = telegramJoined; }

    public int getTasksUnlocked() { return tasksUnlocked; }
    public void setTasksUnlocked(int tasksUnlocked) { this.tasksUnlocked = tasksUnlocked; }

    public List<String> getClaimedAds() {
        if (claimedAds == null) claimedAds = new ArrayList<>();
        return claimedAds;
    }
    public void setClaimedAds(List<String> claimedAds) { this.claimedAds = claimedAds; }

    public long getAdStartTimestamp() { return adStartTimestamp; }
    public void setAdStartTimestamp(long adStartTimestamp) { this.adStartTimestamp = adStartTimestamp; }
}
