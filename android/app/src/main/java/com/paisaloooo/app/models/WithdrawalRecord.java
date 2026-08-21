package com.paisaloooo.app.models;

public class WithdrawalRecord {
    private String id;
    private String userName;
    private long amount;
    private String paymentMethod;
    private String timeAgo;
    private String status;

    public WithdrawalRecord(String id, String userName, long amount, String paymentMethod, String timeAgo, String status) {
        this.id = id;
        this.userName = userName;
        this.amount = amount;
        this.paymentMethod = paymentMethod;
        this.timeAgo = timeAgo;
        this.status = status;
    }

    public String getId() { return id; }
    public String getUserName() { return userName; }
    public long getAmount() { return amount; }
    public String getPaymentMethod() { return paymentMethod; }
    public String getTimeAgo() { return timeAgo; }
    public String getStatus() { return status; }
}
