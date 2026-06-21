package com.dronemedical.model;

import java.time.LocalDateTime;

public class Notification {
    private String id;
    private String title;
    private String message;
    private String type; // INFO, SUCCESS, WARNING, ERROR
    private String targetRole; // ALL, ADMIN, HOSPITAL, SUPPLIER
    private String targetUserId;
    private boolean read;
    private LocalDateTime createdAt;

    public Notification() {}

    public Notification(String id, String title, String message, String type,
                        String targetRole, String targetUserId) {
        this.id = id;
        this.title = title;
        this.message = message;
        this.type = type;
        this.targetRole = targetRole;
        this.targetUserId = targetUserId;
        this.read = false;
        this.createdAt = LocalDateTime.now();
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }
    public String getTargetUserId() { return targetUserId; }
    public void setTargetUserId(String targetUserId) { this.targetUserId = targetUserId; }
    public boolean isRead() { return read; }
    public void setRead(boolean read) { this.read = read; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
