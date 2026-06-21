package com.dronemedical.model;

public class Drone {
    private String id;
    private String droneCode;
    private String status; // Active, Idle, Maintenance
    private int batteryLevel;
    private double latitude;
    private double longitude;
    private double maxSpeed;
    private String currentDeliveryId;

    public Drone() {}

    public Drone(String id, String droneCode, String status, int batteryLevel,
                 double latitude, double longitude, double maxSpeed) {
        this.id = id;
        this.droneCode = droneCode;
        this.status = status;
        this.batteryLevel = batteryLevel;
        this.latitude = latitude;
        this.longitude = longitude;
        this.maxSpeed = maxSpeed;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getDroneCode() { return droneCode; }
    public void setDroneCode(String droneCode) { this.droneCode = droneCode; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public int getBatteryLevel() { return batteryLevel; }
    public void setBatteryLevel(int batteryLevel) { this.batteryLevel = batteryLevel; }
    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }
    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }
    public double getMaxSpeed() { return maxSpeed; }
    public void setMaxSpeed(double maxSpeed) { this.maxSpeed = maxSpeed; }
    public String getCurrentDeliveryId() { return currentDeliveryId; }
    public void setCurrentDeliveryId(String currentDeliveryId) { this.currentDeliveryId = currentDeliveryId; }
}
