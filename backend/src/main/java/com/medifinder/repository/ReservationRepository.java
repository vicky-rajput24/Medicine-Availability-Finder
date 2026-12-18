package com.medifinder.repository;

import com.medifinder.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, String> {
    List<Reservation> findByCustomerEmailIgnoreCaseOrderByCreatedAtDesc(String email);
    List<Reservation> findByPharmacyIdOrderByCreatedAtDesc(Long pharmacyId);
    List<Reservation> findByPharmacyNameIgnoreCaseOrderByCreatedAtDesc(String pharmacyName);
    List<Reservation> findAllByOrderByCreatedAtDesc();
}
