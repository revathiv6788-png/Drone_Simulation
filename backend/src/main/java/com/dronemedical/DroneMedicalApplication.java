package com.dronemedical;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class DroneMedicalApplication {
    public static void main(String[] args) {
        SpringApplication.run(DroneMedicalApplication.class, args);
    }
}
