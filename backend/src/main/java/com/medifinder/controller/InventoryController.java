package com.medifinder.controller;

import com.medifinder.dto.ApiResponse;
import com.medifinder.model.InventoryLog;
import com.medifinder.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "*")
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<InventoryLog>>> getAllLogs() {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getAllLogs()));
    }

    @GetMapping("/pharmacy/{pharmacyId}")
    public ResponseEntity<ApiResponse<List<InventoryLog>>> getPharmacyLogs(@PathVariable Long pharmacyId) {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getPharmacyLogs(pharmacyId)));
    }

    @PostMapping("/sale")
    public ResponseEntity<ApiResponse<InventoryLog>> logSale(@RequestBody InventoryLog log) {
        return ResponseEntity.ok(ApiResponse.ok("Sale recorded", inventoryService.recordSale(log)));
    }

    @PostMapping("/purchase")
    public ResponseEntity<ApiResponse<InventoryLog>> logPurchase(@RequestBody InventoryLog log) {
        return ResponseEntity.ok(ApiResponse.ok("Purchase recorded", inventoryService.recordPurchase(log)));
    }
}
