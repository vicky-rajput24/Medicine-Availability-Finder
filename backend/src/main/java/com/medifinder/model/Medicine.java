package com.medifinder.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "medicines")
public class Medicine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(nullable = false, length = 150)
    private String company;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Integer stock = 0;

    @Column(name = "expiry_date", nullable = false, length = 50)
    private String expiry;

    @Column(length = 100)
    private String category = "General";

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url", length = 500)
    private String image;

    @Column(name = "pharmacy_id")
    private Long pharmacyId;

    @Column(name = "pharmacy_name", nullable = false, length = 200)
    private String pharmacyName;

    @Column(name = "pharmacy_latitude")
    private Double pharmacyLatitude;

    @Column(name = "pharmacy_longitude")
    private Double pharmacyLongitude;

    @Column(name = "pharmacy_upi_id", length = 100)
    private String pharmacyUpiId = "medifinder@upi";

    @Column(name = "opening_time", length = 20)
    private String openingTime = "08:00";

    @Column(name = "closing_time", length = 20)
    private String closingTime = "22:00";

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Medicine() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }

    public String getExpiry() { return expiry; }
    public void setExpiry(String expiry) { this.expiry = expiry; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public Long getPharmacyId() { return pharmacyId; }
    public void setPharmacyId(Long pharmacyId) { this.pharmacyId = pharmacyId; }

    public String getPharmacyName() { return pharmacyName; }
    public void setPharmacyName(String pharmacyName) { this.pharmacyName = pharmacyName; }

    public Double getPharmacyLatitude() { return pharmacyLatitude; }
    public void setPharmacyLatitude(Double pharmacyLatitude) { this.pharmacyLatitude = pharmacyLatitude; }

    public Double getPharmacyLongitude() { return pharmacyLongitude; }
    public void setPharmacyLongitude(Double pharmacyLongitude) { this.pharmacyLongitude = pharmacyLongitude; }

    public String getPharmacyUpiId() { return pharmacyUpiId; }
    public void setPharmacyUpiId(String pharmacyUpiId) { this.pharmacyUpiId = pharmacyUpiId; }

    public String getOpeningTime() { return openingTime; }
    public void setOpeningTime(String openingTime) { this.openingTime = openingTime; }

    public String getClosingTime() { return closingTime; }
    public void setClosingTime(String closingTime) { this.closingTime = closingTime; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
