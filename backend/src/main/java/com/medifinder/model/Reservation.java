package com.medifinder.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reservations")
public class Reservation {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "customer_name", nullable = false, length = 150)
    private String customer;

    @Column(name = "customer_email", length = 150)
    private String customerEmail;

    @Column(name = "customer_mobile", nullable = false, length = 20)
    private String mobile;

    @Column(name = "customer_address", columnDefinition = "TEXT")
    private String customerAddress;

    @Column(name = "customer_latitude")
    private Double customerLatitude;

    @Column(name = "customer_longitude")
    private Double customerLongitude;

    @Column(name = "medicine_id")
    private Long medicineId;

    @Column(name = "medicine_name", nullable = false, length = 200)
    private String medicine;

    @Column(nullable = false)
    private Integer quantity = 1;

    @Column(name = "unit_price", nullable = false)
    private Double price;

    @Column(name = "total_amount", nullable = false)
    private Double totalAmount;

    @Column(name = "pharmacy_id")
    private Long pharmacyId;

    @Column(name = "pharmacy_name", nullable = false, length = 200)
    private String pharmacyName;

    @Column(name = "pharmacy_latitude")
    private Double pharmacyLatitude;

    @Column(name = "pharmacy_longitude")
    private Double pharmacyLongitude;

    @Column(name = "pharmacy_upi_id", length = 100)
    private String pharmacyUpiId;

    @Column(name = "payment_method", length = 50)
    private String paymentMethod = "COD";

    @Column(name = "payment_status", length = 50)
    private String paymentStatus = "PENDING";

    @Column(name = "transaction_id", length = 100)
    private String transactionId;

    @Column(length = 50)
    private String status = "CONFIRMED";

    @Column(name = "reservation_date", length = 100)
    private String reservationDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Reservation() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCustomer() { return customer; }
    public void setCustomer(String customer) { this.customer = customer; }

    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getCustomerAddress() { return customerAddress; }
    public void setCustomerAddress(String customerAddress) { this.customerAddress = customerAddress; }

    public Double getCustomerLatitude() { return customerLatitude; }
    public void setCustomerLatitude(Double customerLatitude) { this.customerLatitude = customerLatitude; }

    public Double getCustomerLongitude() { return customerLongitude; }
    public void setCustomerLongitude(Double customerLongitude) { this.customerLongitude = customerLongitude; }

    public Long getMedicineId() { return medicineId; }
    public void setMedicineId(Long medicineId) { this.medicineId = medicineId; }

    public String getMedicine() { return medicine; }
    public void setMedicine(String medicine) { this.medicine = medicine; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }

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

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getReservationDate() { return reservationDate; }
    public void setReservationDate(String reservationDate) { this.reservationDate = reservationDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
