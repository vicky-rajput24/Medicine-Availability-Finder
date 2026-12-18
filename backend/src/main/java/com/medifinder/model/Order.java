package com.medifinder.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "customer_name", nullable = false, length = 150)
    private String customer;

    @Column(name = "customer_email", length = 150)
    private String customerEmail;

    @Column(name = "customer_mobile", length = 20)
    private String mobile;

    @Column(name = "customer_address", columnDefinition = "TEXT")
    private String address;

    @Column(name = "pharmacy_name", length = 200)
    private String pharmacyName;

    @Column(name = "total_amount", nullable = false)
    private Double totalAmount = 0.0;

    @Column(length = 50)
    private String status = "Processing";

    @Column(name = "payment_method", length = 50)
    private String paymentMethod = "COD";

    @Column(name = "items_json", columnDefinition = "TEXT")
    private String items;

    @Column(name = "order_date", length = 100)
    private String orderDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Order() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCustomer() { return customer; }
    public void setCustomer(String customer) { this.customer = customer; }

    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getPharmacyName() { return pharmacyName; }
    public void setPharmacyName(String pharmacyName) { this.pharmacyName = pharmacyName; }

    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getItems() { return items; }
    public void setItems(String items) { this.items = items; }

    public String getOrderDate() { return orderDate; }
    public void setOrderDate(String orderDate) { this.orderDate = orderDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
