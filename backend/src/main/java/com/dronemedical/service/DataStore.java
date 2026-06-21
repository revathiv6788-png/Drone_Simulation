package com.dronemedical.service;

import com.dronemedical.model.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class DataStore {

    private final List<User> users = new ArrayList<>();
    private final List<Drone> drones = new ArrayList<>();
    private final List<MedicalRequest> requests = new ArrayList<>();
    private final List<Delivery> deliveries = new ArrayList<>();
    private final List<Notification> notifications = new ArrayList<>();

    public DataStore() {
        initUsers();
        initDrones();
        initSampleData();
    }

    private void initUsers() {
        users.add(new User("u1", "admin", "admin123", "ADMIN", "System Admin", "admin@dronemedical.com"));
        users.add(new User("u2", "city_hospital", "hospital123", "HOSPITAL", "City General Hospital", "cityhospital@health.com"));
        users.add(new User("u3", "apollo_hospital", "hospital123", "HOSPITAL", "Apollo Medical Center", "apollo@health.com"));
        users.add(new User("u4", "medisupply", "supplier123", "SUPPLIER", "MediSupply Co.", "supply@medisupply.com"));
        users.add(new User("u5", "pharmalink", "supplier123", "SUPPLIER", "PharmaLink Logistics", "supply@pharmalink.com"));
    }

    private void initDrones() {
        drones.add(new Drone("d1", "DRN-001", "Active", 92, 28.6139, 77.2090, 80.0));
        drones.add(new Drone("d2", "DRN-002", "Idle", 78, 28.6200, 77.2200, 75.0));
        drones.add(new Drone("d3", "DRN-003", "Active", 65, 28.6050, 77.1950, 85.0));
        drones.add(new Drone("d4", "DRN-004", "Maintenance", 20, 28.6300, 77.2300, 70.0));
        drones.add(new Drone("d5", "DRN-005", "Idle", 88, 28.6100, 77.2150, 80.0));
    }

    private void initSampleData() {
        // Sample completed request
        MedicalRequest r1 = new MedicalRequest();
        r1.setId("req1");
        r1.setHospitalId("u2");
        r1.setHospitalName("City General Hospital");
        r1.setSupplierId("u4");
        r1.setSupplierName("MediSupply Co.");
        r1.setMedicineType("Blood Plasma");
        r1.setQuantity("5 units");
        r1.setUrgency("CRITICAL");
        r1.setStatus("delivered");
        r1.setNotes("Urgent need for ICU patient");
        r1.setCreatedAt(LocalDateTime.now().minusHours(3));
        r1.setUpdatedAt(LocalDateTime.now().minusMinutes(30));
        r1.setDestLatitude(28.6200);
        r1.setDestLongitude(77.2200);
        List<StatusLog> logs1 = new ArrayList<>();
        logs1.add(new StatusLog("pending", LocalDateTime.now().minusHours(3), "Request created"));
        logs1.add(new StatusLog("approved", LocalDateTime.now().minusHours(2).minusMinutes(30), "Approved by supplier"));
        logs1.add(new StatusLog("packed", LocalDateTime.now().minusHours(2), "Package prepared"));
        logs1.add(new StatusLog("dispatched", LocalDateTime.now().minusHours(1).minusMinutes(30), "Drone dispatched"));
        logs1.add(new StatusLog("in_transit", LocalDateTime.now().minusHours(1), "En route"));
        logs1.add(new StatusLog("delivered", LocalDateTime.now().minusMinutes(30), "Successfully delivered"));
        r1.setStatusLogs(logs1);
        requests.add(r1);

        // Sample in-transit request
        MedicalRequest r2 = new MedicalRequest();
        r2.setId("req2");
        r2.setHospitalId("u3");
        r2.setHospitalName("Apollo Medical Center");
        r2.setSupplierId("u4");
        r2.setSupplierName("MediSupply Co.");
        r2.setMedicineType("Insulin");
        r2.setQuantity("20 vials");
        r2.setUrgency("HIGH");
        r2.setStatus("in_transit");
        r2.setNotes("Diabetic emergency ward stock");
        r2.setCreatedAt(LocalDateTime.now().minusHours(1));
        r2.setUpdatedAt(LocalDateTime.now().minusMinutes(15));
        r2.setDestLatitude(28.6050);
        r2.setDestLongitude(77.1950);
        List<StatusLog> logs2 = new ArrayList<>();
        logs2.add(new StatusLog("pending", LocalDateTime.now().minusHours(1), "Request created"));
        logs2.add(new StatusLog("approved", LocalDateTime.now().minusMinutes(50), "Approved"));
        logs2.add(new StatusLog("packed", LocalDateTime.now().minusMinutes(40), "Packed"));
        logs2.add(new StatusLog("dispatched", LocalDateTime.now().minusMinutes(30), "Dispatched"));
        logs2.add(new StatusLog("in_transit", LocalDateTime.now().minusMinutes(15), "In transit"));
        r2.setStatusLogs(logs2);
        requests.add(r2);

        // Sample pending request
        MedicalRequest r3 = new MedicalRequest();
        r3.setId("req3");
        r3.setHospitalId("u2");
        r3.setHospitalName("City General Hospital");
        r3.setSupplierId(null);
        r3.setSupplierName(null);
        r3.setMedicineType("Epinephrine");
        r3.setQuantity("10 doses");
        r3.setUrgency("CRITICAL");
        r3.setStatus("pending");
        r3.setNotes("Anaphylaxis treatment");
        r3.setCreatedAt(LocalDateTime.now().minusMinutes(10));
        r3.setUpdatedAt(LocalDateTime.now().minusMinutes(10));
        r3.setDestLatitude(28.6139);
        r3.setDestLongitude(77.2090);
        List<StatusLog> logs3 = new ArrayList<>();
        logs3.add(new StatusLog("pending", LocalDateTime.now().minusMinutes(10), "Request created"));
        r3.setStatusLogs(logs3);
        requests.add(r3);

        // Sample delivery
        Delivery del1 = new Delivery();
        del1.setId("del1");
        del1.setRequestId("req2");
        del1.setDroneId("d1");
        del1.setDroneCode("DRN-001");
        del1.setOriginLatitude(28.6139);
        del1.setOriginLongitude(77.2090);
        del1.setDestinationLatitude(28.6050);
        del1.setDestinationLongitude(77.1950);
        del1.setStatus("in_transit");
        del1.setCreatedAt(LocalDateTime.now().minusMinutes(30));
        del1.setEstimatedArrival(LocalDateTime.now().plusMinutes(15));
        deliveries.add(del1);

        // Sample notifications
        notifications.add(new Notification("n1", "New Request", "City General Hospital requested Blood Plasma", "INFO", "ALL", null));
        notifications.add(new Notification("n2", "Request Approved", "Insulin request approved by MediSupply", "SUCCESS", "ALL", null));
        notifications.add(new Notification("n3", "Drone Dispatched", "DRN-001 dispatched for Insulin delivery", "INFO", "ALL", null));
        notifications.add(new Notification("n4", "Critical Request", "Epinephrine urgently needed at City Hospital", "WARNING", "SUPPLIER", null));
    }

    // Getters
    public List<User> getUsers() { return users; }
    public List<Drone> getDrones() { return drones; }
    public List<MedicalRequest> getRequests() { return requests; }
    public List<Delivery> getDeliveries() { return deliveries; }
    public List<Notification> getNotifications() { return notifications; }

    public Optional<User> findUserById(String id) {
        return users.stream().filter(u -> u.getId().equals(id)).findFirst();
    }

    public Optional<Drone> findDroneById(String id) {
        return drones.stream().filter(d -> d.getId().equals(id)).findFirst();
    }

    public Optional<MedicalRequest> findRequestById(String id) {
        return requests.stream().filter(r -> r.getId().equals(id)).findFirst();
    }

    public Optional<Delivery> findDeliveryById(String id) {
        return deliveries.stream().filter(d -> d.getId().equals(id)).findFirst();
    }

    public String generateId() {
        return UUID.randomUUID().toString().substring(0, 8);
    }
}
