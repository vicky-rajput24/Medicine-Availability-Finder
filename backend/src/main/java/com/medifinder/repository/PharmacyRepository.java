package com.medifinder.repository;

import com.medifinder.model.Pharmacy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PharmacyRepository extends JpaRepository<Pharmacy, Long> {
    Optional<Pharmacy> findByEmailIgnoreCase(String email);
    Optional<Pharmacy> findByPharmacyCode(String pharmacyCode);
    Optional<Pharmacy> findByNameIgnoreCase(String name);
    List<Pharmacy> findByStatus(String status);
}
