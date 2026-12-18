package com.medifinder.controller;

import com.medifinder.dto.ApiResponse;
import com.medifinder.model.Pharmacy;
import com.medifinder.service.PharmacyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pharmacies")
@CrossOrigin(origins = "*")
public class PharmacyController {

    @Autowired
    private PharmacyService pharmacyService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Pharmacy>>> getAllPharmacies() {
        return ResponseEntity.ok(ApiResponse.ok(pharmacyService.getAllPharmacies()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Pharmacy>> getPharmacyById(@PathVariable Long id) {
        return pharmacyService.getPharmacyById(id)
                .map(p -> ResponseEntity.ok(ApiResponse.ok(p)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Pharmacy>> createPharmacy(@RequestBody Pharmacy pharmacy) {
        try {
            Pharmacy saved = pharmacyService.savePharmacy(pharmacy);
            return ResponseEntity.ok(ApiResponse.ok("Pharmacy registered successfully", saved));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Pharmacy>> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String status = body.getOrDefault("status", "ACTIVE");
        try {
            Pharmacy updated = pharmacyService.updatePharmacyStatus(id, status);
            return ResponseEntity.ok(ApiResponse.ok("Status updated", updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deletePharmacy(@PathVariable Long id) {
        try {
            pharmacyService.deletePharmacy(id);
            return ResponseEntity.ok(ApiResponse.ok("Pharmacy deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
