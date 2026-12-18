package com.medifinder.service;

import com.medifinder.dto.DashboardSummaryDto;
import com.medifinder.model.*;
import com.medifinder.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private PharmacyRepository pharmacyRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private BroadcastRepository broadcastRepository;

    @Autowired
    private ActivityLogRepository activityLogRepository;

    @Autowired
    private PlatformSettingRepository platformSettingRepository;

    public DashboardSummaryDto getDashboardSummary() {
        DashboardSummaryDto dto = new DashboardSummaryDto();
        dto.setTotalMedicines(medicineRepository.count());
        dto.setTotalPharmacies(pharmacyRepository.count());
        dto.setTotalCustomers(userRepository.findByRole("CUSTOMER").size());
        dto.setTotalReservations(reservationRepository.count());
        dto.setTotalOrders(orderRepository.count());
        dto.setOpenComplaints(complaintRepository.countByStatus("Open"));

        double revenue = paymentRepository.findAll().stream()
                .filter(p -> "Success".equalsIgnoreCase(p.getStatus()) || "COMPLETED".equalsIgnoreCase(p.getStatus()))
                .mapToDouble(p -> p.getAmount() != null ? p.getAmount() : 0.0)
                .sum();
        dto.setTotalRevenue(revenue);

        Map<String, Object> extra = new HashMap<>();
        extra.put("activePharmacies", pharmacyRepository.findByStatus("ACTIVE").size());
        dto.setExtraStats(extra);

        return dto;
    }

    // Complaints
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAllByOrderByCreatedAtDesc();
    }

    public Complaint createComplaint(Complaint complaint) {
        if (complaint.getId() == null || complaint.getId().trim().isEmpty()) {
            complaint.setId("TKT-" + System.currentTimeMillis());
        }
        return complaintRepository.save(complaint);
    }

    public Complaint updateComplaintStatus(String id, String status) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Complaint not found: " + id));
        complaint.setStatus(status);
        return complaintRepository.save(complaint);
    }

    // Broadcasts
    public List<Broadcast> getAllBroadcasts() {
        return broadcastRepository.findAllByOrderByCreatedAtDesc();
    }

    public Broadcast createBroadcast(Broadcast broadcast) {
        return broadcastRepository.save(broadcast);
    }

    // Activity Logs
    public List<ActivityLog> getAllActivityLogs() {
        return activityLogRepository.findAllByOrderByCreatedAtDesc();
    }

    public ActivityLog logActivity(String email, String action, String details, String ip) {
        ActivityLog log = new ActivityLog(email, action, details, ip);
        return activityLogRepository.save(log);
    }

    // Settings
    public List<PlatformSetting> getAllSettings() {
        return platformSettingRepository.findAll();
    }

    public PlatformSetting saveSetting(String key, String value, String desc) {
        PlatformSetting setting = platformSettingRepository.findByKey(key)
                .orElse(new PlatformSetting(key, value, desc));
        setting.setValue(value);
        if (desc != null) setting.setDescription(desc);
        return platformSettingRepository.save(setting);
    }
}
