package com.dronemedical.service;
import com.dronemedical.model.Drone;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Random;


@Service
public class DroneService {

    @Autowired
    private DataStore dataStore;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    private final Random random = new Random();

    public List<Drone> getAllDrones() {
        return dataStore.getDrones();
    }

    public Optional<Drone> getDroneById(String id) {
        return dataStore.findDroneById(id);
    }

    public Drone updateDrone(String id, Drone updatedDrone) {
        Optional<Drone> existing = dataStore.findDroneById(id);
        if (existing.isPresent()) {
            Drone drone = existing.get();
            if (updatedDrone.getStatus() != null) drone.setStatus(updatedDrone.getStatus());
            if (updatedDrone.getBatteryLevel() > 0) drone.setBatteryLevel(updatedDrone.getBatteryLevel());
            return drone;
        }
        return null;
    }

    @Scheduled(fixedRate = 3000)
    public void simulateDroneMovement() {
        List<Drone> drones = dataStore.getDrones();
        for (Drone drone : drones) {
            if ("Active".equals(drone.getStatus())) {
                // Simulate movement
                double latDelta = (random.nextDouble() - 0.5) * 0.002;
                double lngDelta = (random.nextDouble() - 0.5) * 0.002;
                drone.setLatitude(drone.getLatitude() + latDelta);
                drone.setLongitude(drone.getLongitude() + lngDelta);

                // Drain battery slowly
                if (drone.getBatteryLevel() > 10) {
                    drone.setBatteryLevel(drone.getBatteryLevel() - 1);
                }
            }
        }
        // Broadcast drone positions via WebSocket
        messagingTemplate.convertAndSend("/topic/drones", drones);
    }
}
