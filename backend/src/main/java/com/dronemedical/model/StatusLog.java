package com.dronemedical.model;

import java.time.LocalDateTime;

public class StatusLog {
    private String status;
    private LocalDateTime timestamp;
    private String note;

    public StatusLog() {}

    public StatusLog(String status, LocalDateTime timestamp, String note) {
        this.status = status;
        this.timestamp = timestamp;
        this.note = note;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
}
