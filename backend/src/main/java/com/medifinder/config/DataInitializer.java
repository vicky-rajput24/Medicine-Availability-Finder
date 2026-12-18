package com.medifinder.config;

import com.medifinder.model.*;
import com.medifinder.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PharmacyRepository pharmacyRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private PlatformSettingRepository platformSettingRepository;

    @Autowired
    private BroadcastRepository broadcastRepository;

    @Autowired
    private ComplaintRepository complaintRepository;

    @Override
    public void run(String... args) {
        try {
            initUsers();
            initPharmacies();
            initMedicines();
            initSettings();
            initBroadcasts();
            initComplaints();
        } catch (Exception e) {
            System.err.println("Notice: DataInitializer initialization: " + e.getMessage());
        }
    }

    private void initUsers() {
        if (!userRepository.existsByEmailIgnoreCase("admin@gmail.com")) {
            userRepository.save(new User("System Administrator", "admin@gmail.com", "admin123", "9876543210", "ADMIN", "ACTIVE", "MediFinder HQ"));
        }
        if (!userRepository.existsByEmailIgnoreCase("rahul.sharma@gmail.com")) {
            userRepository.save(new User("Rahul Sharma", "rahul.sharma@gmail.com", "rahul123", "9899112233", "CUSTOMER", "ACTIVE", "B-12, Sector 18, Noida"));
        }
        if (!userRepository.existsByEmailIgnoreCase("priya.patel@gmail.com")) {
            userRepository.save(new User("Priya Patel", "priya.patel@gmail.com", "priya123", "9899223344", "CUSTOMER", "ACTIVE", "Flat 402, Green Park, New Delhi"));
        }
    }

    private void initPharmacies() {
        if (pharmacyRepository.count() == 0) {
            Pharmacy p1 = new Pharmacy();
            p1.setPharmacyCode("PHARM-APOLLO-01");
            p1.setName("Apollo Pharmacy");
            p1.setOwnerName("Dr. Ramesh Kumar");
            p1.setPhone("+91 9811223344");
            p1.setEmail("apollo.pharmacy@gmail.com");
            p1.setAddress("Shop 4, Block B, Connaught Place, New Delhi");
            p1.setLatitude(28.6139);
            p1.setLongitude(77.2090);
            p1.setUpiId("apollopharmacy@upi");
            p1.setOpeningTime("08:00");
            p1.setClosingTime("22:00");
            p1.setStatus("ACTIVE");

            Pharmacy p2 = new Pharmacy();
            p2.setPharmacyCode("PHARM-MEDPLUS-01");
            p2.setName("MedPlus");
            p2.setOwnerName("Suresh Gupta");
            p2.setPhone("+91 9822334455");
            p2.setEmail("medplus.pharmacy@gmail.com");
            p2.setAddress("12/4 Pusa Road, Karol Bagh, New Delhi");
            p2.setLatitude(28.6200);
            p2.setLongitude(77.2150);
            p2.setUpiId("medplus@upi");
            p2.setOpeningTime("09:00");
            p2.setClosingTime("23:00");
            p2.setStatus("ACTIVE");

            Pharmacy p3 = new Pharmacy();
            p3.setPharmacyCode("PHARM-WELLNESS-01");
            p3.setName("Wellness Forever");
            p3.setOwnerName("Kavita Singhal");
            p3.setPhone("+91 9833445566");
            p3.setEmail("wellness.pharmacy@gmail.com");
            p3.setAddress("Central Market, Lajpat Nagar II, New Delhi");
            p3.setLatitude(28.6050);
            p3.setLongitude(77.2200);
            p3.setUpiId("wellness@upi");
            p3.setOpeningTime("24 Hours");
            p3.setClosingTime("24 Hours");
            p3.setStatus("ACTIVE");

            pharmacyRepository.saveAll(Arrays.asList(p1, p2, p3));
        }
    }

    private void initMedicines() {
        if (medicineRepository.count() == 0) {
            Medicine m1 = new Medicine();
            m1.setName("Paracetamol 650mg");
            m1.setCompany("Dolo (Micro Labs)");
            m1.setPrice(32.0);
            m1.setStock(45);
            m1.setExpiry("2026-12-31");
            m1.setPharmacyName("Apollo Pharmacy");
            m1.setPharmacyId(1L);
            m1.setPharmacyLatitude(28.6139);
            m1.setPharmacyLongitude(77.2090);
            m1.setPharmacyUpiId("apollopharmacy@upi");
            m1.setImage("https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500");

            Medicine m2 = new Medicine();
            m2.setName("Azithromycin 500mg");
            m2.setCompany("Zithromax (Cipla)");
            m2.setPrice(118.0);
            m2.setStock(25);
            m2.setExpiry("2026-10-15");
            m2.setPharmacyName("MedPlus");
            m2.setPharmacyId(2L);
            m2.setPharmacyLatitude(28.6200);
            m2.setPharmacyLongitude(77.2150);
            m2.setPharmacyUpiId("medplus@upi");
            m2.setImage("https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500");

            Medicine m3 = new Medicine();
            m3.setName("Cetirizine 10mg");
            m3.setCompany("Cetzine (Dr. Reddy's)");
            m3.setPrice(45.0);
            m3.setStock(8);
            m3.setExpiry("2027-03-20");
            m3.setPharmacyName("Wellness Forever");
            m3.setPharmacyId(3L);
            m3.setPharmacyLatitude(28.6050);
            m3.setPharmacyLongitude(77.2200);
            m3.setPharmacyUpiId("wellness@upi");
            m3.setImage("https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500");

            Medicine m4 = new Medicine();
            m4.setName("Amoxicillin 500mg");
            m4.setCompany("Mox (Sun Pharma)");
            m4.setPrice(95.0);
            m4.setStock(30);
            m4.setExpiry("2026-11-20");
            m4.setPharmacyName("Apollo Pharmacy");
            m4.setPharmacyId(1L);
            m4.setPharmacyLatitude(28.6139);
            m4.setPharmacyLongitude(77.2090);
            m4.setPharmacyUpiId("apollopharmacy@upi");
            m4.setImage("https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500");

            medicineRepository.saveAll(Arrays.asList(m1, m2, m3, m4));
        }
    }

    private void initSettings() {
        if (platformSettingRepository.count() == 0) {
            platformSettingRepository.save(new PlatformSetting("platform_name", "MediFinder", "Public title of the application"));
            platformSettingRepository.save(new PlatformSetting("support_email", "support@medifinder.com", "Primary support email"));
            platformSettingRepository.save(new PlatformSetting("default_currency", "INR (₹)", "System currency"));
            platformSettingRepository.save(new PlatformSetting("commission_rate", "2.5", "Platform commission rate"));
            platformSettingRepository.save(new PlatformSetting("default_upi_id", "medifinder@upi", "Default merchant UPI VPA"));
        }
    }

    private void initBroadcasts() {
        if (broadcastRepository.count() == 0) {
            Broadcast b = new Broadcast();
            b.setTitle("Real-time UPI Payments Live!");
            b.setMessage("Customers can now scan pharmacy QR codes directly to reserve medicines.");
            b.setAudience("ALL");
            b.setStatus("Active");
            broadcastRepository.save(b);
        }
    }

    private void initComplaints() {
        if (complaintRepository.count() == 0) {
            Complaint c = new Complaint();
            c.setId("TKT-501");
            c.setUserType("Customer");
            c.setUserName("Rahul Sharma");
            c.setUserEmail("rahul.sharma@gmail.com");
            c.setSubject("Medicine dosage query");
            c.setMessage("Can I take Paracetamol after food?");
            c.setPriority("Low");
            c.setStatus("Resolved");
            complaintRepository.save(c);
        }
    }
}
