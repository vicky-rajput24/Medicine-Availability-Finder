package com.medifinder;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MediFinderApplication {

    public static void main(String[] args) {
        SpringApplication.run(MediFinderApplication.class, args);
        System.out.println("=================================================");
        System.out.println("  MediFinder Spring Boot Backend Started! 🚀    ");
        System.out.println("  REST Endpoints Base: http://localhost:8080/api ");
        System.out.println("=================================================");
    }
}
