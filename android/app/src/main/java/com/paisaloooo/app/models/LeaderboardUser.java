package com.paisaloooo.app.models;

public class LeaderboardUser {
    private int rank;
    private String id;
    private String fullName;
    private String displayName;
    private String initials;
    private long balance;
    private String displayBalance;
    private int referralCount;
    private int withdrawnCount;

    public LeaderboardUser(int rank, String id, String fullName, String displayName, String initials, long balance, String displayBalance, int referralCount, int withdrawnCount) {
        this.rank = rank;
        this.id = id;
        this.fullName = fullName;
        this.displayName = displayName;
        this.initials = initials;
        this.balance = balance;
        this.displayBalance = displayBalance;
        this.referralCount = referralCount;
        this.withdrawnCount = withdrawnCount;
    }

    public int getRank() { return rank; }
    public String getId() { return id; }
    public String getFullName() { return fullName; }
    public String getDisplayName() { return displayName; }
    public String getInitials() { return initials; }
    public long getBalance() { return balance; }
    public String getDisplayBalance() { return displayBalance; }
    public int getReferralCount() { return referralCount; }
    public int getWithdrawnCount() { return withdrawnCount; }
}
