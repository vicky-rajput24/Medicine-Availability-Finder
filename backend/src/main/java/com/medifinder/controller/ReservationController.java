package com.medifinder.controller;

import com.medifinder.dto.ApiResponse;
import com.medifinder.model.Reservation;
import com.medifinder.service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Reservation>>> getAllReservations() {
        return ResponseEntity.ok(ApiResponse.ok(reservationService.getAllReservations()));
    }

    @GetMapping("/customer")
    public ResponseEntity<ApiResponse<List<Reservation>>> getCustomerReservations(@RequestParam String email) {
        return ResponseEntity.ok(ApiResponse.ok(reservationService.getCustomerReservations(email)));
    }

    @GetMapping("/pharmacy")
    public ResponseEntity<ApiResponse<List<Reservation>>> getPharmacyReservations(@RequestParam String name) {
        return ResponseEntity.ok(ApiResponse.ok(reservationService.getPharmacyReservations(name)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Reservation>> createReservation(@RequestBody Reservation reservation) {
        try {
            Reservation saved = reservationService.createReservation(reservation);
            return ResponseEntity.ok(ApiResponse.ok("Reservation created successfully", saved));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Reservation>> updateStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        String status = body.getOrDefault("status", "CONFIRMED");
        try {
            Reservation updated = reservationService.updateStatus(id, status);
            return ResponseEntity.ok(ApiResponse.ok("Reservation status updated", updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PatchMapping("/{id}/payment")
    public ResponseEntity<ApiResponse<Reservation>> updatePayment(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        String paymentStatus = body.getOrDefault("paymentStatus", "COMPLETED");
        String transactionId = body.get("transactionId");
        try {
            Reservation updated = reservationService.updatePaymentStatus(id, paymentStatus, transactionId);
            return ResponseEntity.ok(ApiResponse.ok("Payment status verified", updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
