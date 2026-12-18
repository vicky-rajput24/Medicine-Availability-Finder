package com.medifinder.dto;

public class LoginResponse {

    private String token;
    private String role;
    private Long userId;
    private String name;
    private String email;
    private String mobile;
    private Long pharmacyId;
    private String pharmacyName;
    private String pharmacyUpiId;

    public LoginResponse() {}

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public Long getPharmacyId() { return pharmacyId; }
    public void setPharmacyId(Long pharmacyId) { this.pharmacyId = pharmacyId; }

    public String getPharmacyName() { return pharmacyName; }
    public void setPharmacyName(String pharmacyName) { this.pharmacyName = pharmacyName; }

    public String getPharmacyUpiId() { return pharmacyUpiId; }
    public void setPharmacyUpiId(String pharmacyUpiId) { this.pharmacyUpiId = pharmacyUpiId; }
}
