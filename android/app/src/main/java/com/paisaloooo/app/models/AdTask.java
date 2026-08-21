package com.paisaloooo.app.models;

public class AdTask {
    private String id;
    private int taskNumber;
    private String title;
    private long reward;

    public AdTask(String id, int taskNumber, String title, long reward) {
        this.id = id;
        this.taskNumber = taskNumber;
        this.title = title;
        this.reward = reward;
    }

    public String getId() { return id; }
    public int getTaskNumber() { return taskNumber; }
    public String getTitle() { return title; }
    public long getReward() { return reward; }
}
