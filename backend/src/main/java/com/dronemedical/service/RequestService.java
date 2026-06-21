package com.dronemedical.service;

import com.dronemedical.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class RequestService {

    @Autowired
    private DataStore dataStore;

    @Autowired
    private NotificationService notificationService;

    public List<MedicalRequest> getAllRequests() {
        return dataStore.getRequests();
    }

    public MedicalRequest createRequest(MedicalRequest request) {
        request.setId(dataStore.generateId());
        request.setStatus("pending");
        request.setCreatedAt(LocalDateTime.now());
        request.setUpdatedAt(LocalDateTime.now());

        List<StatusLog> logs = new ArrayList<>();
        logs.add(new StatusLog("pending", LocalDateTime.now(), "Request submitted"));
        request.setStatusLogs(logs);

        dataStore.getRequests().add(request);

        notificationService.createNotification(
            "New Medical Request",
            request.getHospitalName() + " requested " + request.getMedicineType(),
            "INFO",
            "SUPPLIER",
            null
        );
        notificationService.createNotification(
            "Request Created",
            "Your request for " + request.getMedicineType() + " was submitted successfully",
            "SUCCESS",
            "HOSPITAL",
            request.getHospitalId()
        );

        return request;
    }

    public MedicalRequest updateRequest(String id, MedicalRequest updatedRequest) {
        Optional<MedicalRequest> existing = dataStore.findRequestById(id);
        if (existing.isPresent()) {
            MedicalRequest req = existing.get();
            String oldStatus = req.getStatus();
            String newStatus = updatedRequest.getStatus();

            if (newStatus != null && !newStatus.equals(oldStatus)) {
                req.setStatus(newStatus);
                req.setUpdatedAt(LocalDateTime.now());

                if (req.getStatusLogs() == null) req.setStatusLogs(new ArrayList<>());
                req.getStatusLogs().add(new StatusLog(newStatus, LocalDateTime.now(), getStatusNote(newStatus)));

                handleStatusNotification(req, newStatus);
            }

            if (updatedRequest.getSupplierId() != null) {
                req.setSupplierId(updatedRequest.getSupplierId());
                req.setSupplierName(updatedRequest.getSupplierName());
            }

            return req;
        }
        return null;
    }

    private String getStatusNote(String status) {
        return switch (status) {
            case "approved" -> "Request approved by supplier";
            case "rejected" -> "Request rejected";
            case "packed" -> "Package prepared and sealed";
            case "dispatched" -> "Drone dispatched";
            case "in_transit" -> "Drone en route to destination";
            case "delivered" -> "Successfully delivered";
            default -> "Status updated";
        };
    }

    private void handleStatusNotification(MedicalRequest req, String status) {
        switch (status) {
            case "approved" -> notificationService.createNotification(
                "Request Approved",
                "Your " + req.getMedicineType() + " request has been approved",
                "SUCCESS", "HOSPITAL", req.getHospitalId()
            );
            case "rejected" -> notificationService.createNotification(
                "Request Rejected",
                "Your " + req.getMedicineType() + " request was rejected",
                "ERROR", "HOSPITAL", req.getHospitalId()
            );
            case "dispatched" -> notificationService.createNotification(
                "Drone Dispatched",
                "Drone dispatched for " + req.getMedicineType() + " delivery",
                "INFO", "ALL", null
            );
            case "delivered" -> notificationService.createNotification(
                "Delivery Complete",
                req.getMedicineType() + " delivered to " + req.getHospitalName(),
                "SUCCESS", "ALL", null
            );
        }
    }
}
