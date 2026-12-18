package com.medifinder.controller;

import com.medifinder.dto.ApiResponse;
import com.medifinder.dto.DashboardSummaryDto;
import com.medifinder.model.*;
import com.medifinder.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // Summary & KPIs
    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<DashboardSummaryDto>> getSummary() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getDashboardSummary()));
    }

    // Complaints
    @GetMapping("/complaints")
    public ResponseEntity<ApiResponse<List<Complaint>>> getComplaints() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getAllComplaints()));
    }

    @PostMapping("/complaints")
    public ResponseEntity<ApiResponse<Complaint>> createComplaint(@RequestBody Complaint complaint) {
        return ResponseEntity.ok(ApiResponse.ok("Complaint registered", adminService.createComplaint(complaint)));
    }

    @PatchMapping("/complaints/{id}/status")
    public ResponseEntity<ApiResponse<Complaint>> updateComplaintStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        String status = body.getOrDefault("status", "Resolved");
        return ResponseEntity.ok(ApiResponse.ok("Status updated", adminService.updateComplaintStatus(id, status)));
    }

    // Broadcasts
    @GetMapping("/broadcasts")
    public ResponseEntity<ApiResponse<List<Broadcast>>> getBroadcasts() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getAllBroadcasts()));
    }

    @PostMapping("/broadcasts")
    public ResponseEntity<ApiResponse<Broadcast>> createBroadcast(@RequestBody Broadcast broadcast) {
        return ResponseEntity.ok(ApiResponse.ok("Broadcast published", adminService.createBroadcast(broadcast)));
    }

    // Activity Logs
    @GetMapping("/logs")
    public ResponseEntity<ApiResponse<List<ActivityLog>>> getLogs() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getAllActivityLogs()));
    }

    @PostMapping("/logs")
    public ResponseEntity<ApiResponse<ActivityLog>> createLog(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "system");
        String action = body.getOrDefault("action", "ACTION");
        String details = body.getOrDefault("details", "");
        String ip = body.getOrDefault("ip", "127.0.0.1");
        return ResponseEntity.ok(ApiResponse.ok("Log recorded", adminService.logActivity(email, action, details, ip)));
    }

    // Settings
    @GetMapping("/settings")
    public ResponseEntity<ApiResponse<List<PlatformSetting>>> getSettings() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getAllSettings()));
    }

    @PostMapping("/settings")
    public ResponseEntity<ApiResponse<PlatformSetting>> saveSetting(@RequestBody Map<String, String> body) {
        String key = body.get("key");
        String value = body.get("value");
        String desc = body.get("description");
        return ResponseEntity.ok(ApiResponse.ok("Setting updated", adminService.saveSetting(key, value, desc)));
    }
}
