package com.medifinder.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "pharmacies")
public class Pharmacy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "pharmacy_code", unique = true, length = 50)
    private String pharmacyCode;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(name = "owner_name", length = 150)
    private String ownerName;

    @Column(name = "license_number", length = 100)
    private String licenseNumber;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;

    @Column
    private Double latitude;

    @Column
    private Double longitude;

    @Column(name = "upi_id", nullable = false, length = 100)
    private String upiId = "medifinder@upi";

    @Column(name = "opening_time", length = 20)
    private String openingTime = "08:00";

    @Column(name = "closing_time", length = 20)
    private String closingTime = "22:00";

    @Column(nullable = false, length = 20)
    private String status = "ACTIVE"; // ACTIVE, PENDING, SUSPENDED

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Pharmacy() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPharmacyCode() { return pharmacyCode; }
    public void setPharmacyCode(String pharmacyCode) { this.pharmacyCode = pharmacyCode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }

    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public String getUpiId() { return upiId; }
    public void setUpiId(String upiId) { this.upiId = upiId; }

    public String getOpeningTime() { return openingTime; }
    public void setOpeningTime(String openingTime) { this.openingTime = openingTime; }

    public String getClosingTime() { return closingTime; }
    public void setClosingTime(String closingTime) { this.closingTime = closingTime; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
