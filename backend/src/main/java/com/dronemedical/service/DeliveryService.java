package com.dronemedical.service;

import com.dronemedical.model.Delivery;
import com.dronemedical.model.Drone;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class DeliveryService {

    @Autowired
    private DataStore dataStore;

    public List<Delivery> getAllDeliveries() {
        return dataStore.getDeliveries();
    }

    public Delivery createDelivery(Delivery delivery) {
        delivery.setId(dataStore.generateId());
        delivery.setStatus("dispatched");
        delivery.setCreatedAt(LocalDateTime.now());
        delivery.setEstimatedArrival(LocalDateTime.now().plusMinutes(20));

        // Set drone as active
        Optional<Drone> drone = dataStore.findDroneById(delivery.getDroneId());
        drone.ifPresent(d -> {
            d.setStatus("Active");
            d.setCurrentDeliveryId(delivery.getId());
            delivery.setDroneCode(d.getDroneCode());
            delivery.setOriginLatitude(d.getLatitude());
            delivery.setOriginLongitude(d.getLongitude());
        });

        dataStore.getDeliveries().add(delivery);
        return delivery;
    }

    public Delivery updateDelivery(String id, Delivery updatedDelivery) {
        Optional<Delivery> existing = dataStore.findDeliveryById(id);
        if (existing.isPresent()) {
            Delivery del = existing.get();
            if (updatedDelivery.getStatus() != null) {
                del.setStatus(updatedDelivery.getStatus());

                // If delivered, set drone back to Idle
                if ("delivered".equals(updatedDelivery.getStatus())) {
                    Optional<Drone> drone = dataStore.findDroneById(del.getDroneId());
                    drone.ifPresent(d -> {
                        d.setStatus("Idle");
                        d.setCurrentDeliveryId(null);
                    });
                }
            }
            return del;
        }
        return null;
    }
}
