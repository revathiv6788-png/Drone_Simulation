package com.dronemedical.model;

import java.time.LocalDateTime;
import java.util.List;

public class MedicalRequest {
    private String id;
    private String hospitalId;
    private String hospitalName;
    private String supplierId;
    private String supplierName;
    private String medicineType;
    private String quantity;
    private String urgency; // LOW, MEDIUM, HIGH, CRITICAL
    private String status; // pending, approved, packed, dispatched, in_transit, delivered, rejected
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<StatusLog> statusLogs;
    private double destLatitude;
    private double destLongitude;

    public MedicalRequest() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getHospitalId() { return hospitalId; }
    public void setHospitalId(String hospitalId) { this.hospitalId = hospitalId; }
    public String getHospitalName() { return hospitalName; }
    public void setHospitalName(String hospitalName) { this.hospitalName = hospitalName; }
    public String getSupplierId() { return supplierId; }
    public void setSupplierId(String supplierId) { this.supplierId = supplierId; }
    public String getSupplierName() { return supplierName; }
    public void setSupplierName(String supplierName) { this.supplierName = supplierName; }
    public String getMedicineType() { return medicineType; }
    public void setMedicineType(String medicineType) { this.medicineType = medicineType; }
    public String getQuantity() { return quantity; }
    public void setQuantity(String quantity) { this.quantity = quantity; }
    public String getUrgency() { return urgency; }
    public void setUrgency(String urgency) { this.urgency = urgency; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public List<StatusLog> getStatusLogs() { return statusLogs; }
    public void setStatusLogs(List<StatusLog> statusLogs) { this.statusLogs = statusLogs; }
    public double getDestLatitude() { return destLatitude; }
    public void setDestLatitude(double destLatitude) { this.destLatitude = destLatitude; }
    public double getDestLongitude() { return destLongitude; }
    public void setDestLongitude(double destLongitude) { this.destLongitude = destLongitude; }
}
