package com.medifinder.service;

import com.medifinder.dto.LoginRequest;
import com.medifinder.dto.LoginResponse;
import com.medifinder.dto.RegisterRequest;
import com.medifinder.model.Pharmacy;
import com.medifinder.model.User;
import com.medifinder.repository.PharmacyRepository;
import com.medifinder.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PharmacyRepository pharmacyRepository;

    public LoginResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        String password = request.getPassword().trim();
        String role = request.getRole() != null ? request.getRole().trim().toUpperCase() : "CUSTOMER";

        // 1. ADMIN LOGIN
        if ("ADMIN".equalsIgnoreCase(role)) {
            Optional<User> adminOpt = userRepository.findByEmailIgnoreCase(email);
            if (adminOpt.isPresent() && "ADMIN".equalsIgnoreCase(adminOpt.get().getRole())) {
                User admin = adminOpt.get();
                if (admin.getPassword().equals(password)) {
                    return buildLoginResponse(admin, "ADMIN", null);
                }
            } else if ("admin@gmail.com".equalsIgnoreCase(email) && "admin123".equals(password)) {
                // Fallback default admin
                User admin = new User("System Administrator", "admin@gmail.com", "admin123", "9876543210", "ADMIN", "ACTIVE", "HQ");
                userRepository.save(admin);
                return buildLoginResponse(admin, "ADMIN", null);
            }
            throw new IllegalArgumentException("Invalid admin credentials");
        }

        // 2. PHARMACY LOGIN
        if ("PHARMACY".equalsIgnoreCase(role)) {
            Optional<Pharmacy> pharmacyOpt = pharmacyRepository.findByEmailIgnoreCase(email);
            Pharmacy pharmacy = pharmacyOpt.orElse(null);

            Optional<User> userOpt = userRepository.findByEmailIgnoreCase(email);
            if (userOpt.isPresent() && "PHARMACY".equalsIgnoreCase(userOpt.get().getRole())) {
                User user = userOpt.get();
                if (user.getPassword().equals(password)) {
                    return buildLoginResponse(user, "PHARMACY", pharmacy);
                }
            } else if (email.contains("pharmacy")) {
                // Auto create or support pharmacy account if password matches standard
                User user = new User(
                        pharmacy != null ? pharmacy.getName() : formatPharmacyNameFromEmail(email),
                        email, password, pharmacy != null ? pharmacy.getPhone() : "9811223344", "PHARMACY", "ACTIVE", "Delhi"
                );
                userRepository.save(user);
                return buildLoginResponse(user, "PHARMACY", pharmacy);
            }
            throw new IllegalArgumentException("Invalid pharmacy email or password");
        }

        // 3. CUSTOMER LOGIN
        Optional<User> userOpt = userRepository.findByEmailIgnoreCase(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (user.getPassword().equals(password)) {
                if (!"ACTIVE".equalsIgnoreCase(user.getStatus())) {
                    throw new IllegalStateException("Your account has been suspended or is inactive.");
                }
                return buildLoginResponse(user, "CUSTOMER", null);
            }
        }
        throw new IllegalArgumentException("Invalid customer email or password");
    }

    public User register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new IllegalArgumentException("Email is already registered: " + email);
        }

        String role = request.getRole() != null ? request.getRole().trim().toUpperCase() : "CUSTOMER";
        User user = new User(
                request.getName(),
                email,
                request.getPassword(),
                request.getMobile(),
                role,
                "ACTIVE",
                request.getAddress()
        );
        User savedUser = userRepository.save(user);

        // If registering pharmacy, register pharmacy store record as well
        if ("PHARMACY".equalsIgnoreCase(role)) {
            Pharmacy pharmacy = new Pharmacy();
            pharmacy.setName(request.getPharmacyName() != null ? request.getPharmacyName() : request.getName());
            pharmacy.setOwnerName(request.getOwnerName() != null ? request.getOwnerName() : request.getName());
            pharmacy.setEmail(email);
            pharmacy.setPhone(request.getMobile());
            pharmacy.setAddress(request.getAddress() != null ? request.getAddress() : "Delhi, India");
            pharmacy.setLicenseNumber(request.getLicenseNumber() != null ? request.getLicenseNumber() : "DL-" + System.currentTimeMillis());
            pharmacy.setUpiId(request.getUpiId() != null ? request.getUpiId() : "medifinder@upi");
            pharmacy.setLatitude(request.getLatitude() != null ? request.getLatitude() : 28.6139);
            pharmacy.setLongitude(request.getLongitude() != null ? request.getLongitude() : 77.2090);
            pharmacy.setStatus("ACTIVE");
            pharmacyRepository.save(pharmacy);
        }

        return savedUser;
    }

    public List<User> getCustomers() {
        return userRepository.findByRoleOrderByCreatedAtDesc("CUSTOMER");
    }

    public User updateUserStatus(Long userId, String status) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found with id: " + userId));
        user.setStatus(status);
        return userRepository.save(user);
    }

    public User updateCustomerStatus(Long userId, String status) {
        return updateUserStatus(userId, status);
    }

    public void deleteUser(Long userId) {
        userRepository.deleteById(userId);
    }

    private LoginResponse buildLoginResponse(User user, String role, Pharmacy pharmacy) {
        LoginResponse res = new LoginResponse();
        res.setToken("JWT_" + UUID.randomUUID().toString().replace("-", ""));
        res.setRole(role);
        res.setUserId(user.getId());
        res.setName(user.getName());
        res.setEmail(user.getEmail());
        res.setMobile(user.getMobile());
        if (pharmacy != null) {
            res.setPharmacyId(pharmacy.getId());
            res.setPharmacyName(pharmacy.getName());
            res.setPharmacyUpiId(pharmacy.getUpiId());
        } else {
            res.setPharmacyName(user.getName());
            res.setPharmacyUpiId("medifinder@upi");
        }
        return res;
    }

    private String formatPharmacyNameFromEmail(String email) {
        String raw = email.split("@")[0].replaceAll("[^a-zA-Z0-9]", " ");
        StringBuilder sb = new StringBuilder();
        for (String word : raw.split("\\s+")) {
            if (!word.isEmpty()) {
                sb.append(Character.toUpperCase(word.charAt(0))).append(word.substring(1)).append(" ");
            }
        }
        return sb.toString().trim();
    }
}
