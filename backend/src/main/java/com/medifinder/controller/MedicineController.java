package com.medifinder.controller;

import com.medifinder.dto.ApiResponse;
import com.medifinder.model.Medicine;
import com.medifinder.service.MedicineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "*")
public class MedicineController {

    @Autowired
    private MedicineService medicineService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Medicine>>> getAllMedicines() {
        return ResponseEntity.ok(ApiResponse.ok(medicineService.getAllMedicines()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Medicine>> getMedicineById(@PathVariable Long id) {
        return medicineService.getMedicineById(id)
                .map(m -> ResponseEntity.ok(ApiResponse.ok(m)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Medicine>>> searchMedicines(@RequestParam(required = false) String q) {
        return ResponseEntity.ok(ApiResponse.ok(medicineService.searchMedicines(q)));
    }

    @GetMapping("/pharmacy/{pharmacyId}")
    public ResponseEntity<ApiResponse<List<Medicine>>> getByPharmacyId(@PathVariable Long pharmacyId) {
        return ResponseEntity.ok(ApiResponse.ok(medicineService.getMedicinesByPharmacy(pharmacyId)));
    }

    @GetMapping("/pharmacy-name")
    public ResponseEntity<ApiResponse<List<Medicine>>> getByPharmacyName(@RequestParam String name) {
        return ResponseEntity.ok(ApiResponse.ok(medicineService.getMedicinesByPharmacyName(name)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Medicine>> addMedicine(@RequestBody Medicine medicine) {
        try {
            Medicine saved = medicineService.addMedicine(medicine);
            return ResponseEntity.ok(ApiResponse.ok("Medicine added successfully", saved));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Medicine>> updateMedicine(@PathVariable Long id, @RequestBody Medicine medicine) {
        try {
            Medicine updated = medicineService.updateMedicine(id, medicine);
            return ResponseEntity.ok(ApiResponse.ok("Medicine updated successfully", updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deleteMedicine(@PathVariable Long id) {
        try {
            medicineService.deleteMedicine(id);
            return ResponseEntity.ok(ApiResponse.ok("Medicine deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
