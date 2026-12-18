package com.medifinder.repository;

import com.medifinder.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, String> {
    List<Order> findByCustomerEmailIgnoreCaseOrderByCreatedAtDesc(String email);
    List<Order> findByPharmacyNameIgnoreCaseOrderByCreatedAtDesc(String pharmacyName);
    List<Order> findAllByOrderByCreatedAtDesc();
}
