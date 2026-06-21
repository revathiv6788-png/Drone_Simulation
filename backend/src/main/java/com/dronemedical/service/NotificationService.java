package com.dronemedical.service;

import com.dronemedical.model.Notification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
//import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    @Autowired
    private DataStore dataStore;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public List<Notification> getNotifications(String role, String userId) {
        return dataStore.getNotifications().stream()
                .filter(n -> "ALL".equals(n.getTargetRole())
                        || n.getTargetRole().equals(role)
                        || (userId != null && userId.equals(n.getTargetUserId())))
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .collect(Collectors.toList());
    }

    public void createNotification(String title, String message, String type,
                                   String targetRole, String targetUserId) {
        Notification n = new Notification(
                dataStore.generateId(), title, message, type, targetRole, targetUserId
        );
        dataStore.getNotifications().add(n);
        messagingTemplate.convertAndSend("/topic/notifications", n);
    }

    public void markAllRead(String userId) {
        dataStore.getNotifications().forEach(n -> {
            if (userId == null || userId.equals(n.getTargetUserId()) || n.getTargetUserId() == null) {
                n.setRead(true);
            }
        });
    }
}
