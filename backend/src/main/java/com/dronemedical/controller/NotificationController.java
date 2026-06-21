package com.dronemedical.controller;

import com.dronemedical.model.Notification;
import com.dronemedical.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public ResponseEntity<List<Notification>> getNotifications(
            @RequestParam(defaultValue = "ALL") String role,
            @RequestParam(required = false) String userId) {
        return ResponseEntity.ok(notificationService.getNotifications(role, userId));
    }

    @PutMapping("/read")
    public ResponseEntity<?> markAllRead(@RequestBody(required = false) Map<String, String> body) {
        String userId = body != null ? body.get("userId") : null;
        notificationService.markAllRead(userId);
        return ResponseEntity.ok(Map.of("message", "Marked as read"));
    }
}
