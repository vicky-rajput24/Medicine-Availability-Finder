package com.medifinder.repository;

import com.medifinder.model.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {
    List<Medicine> findByNameContainingIgnoreCase(String name);
    List<Medicine> findByPharmacyId(Long pharmacyId);
    List<Medicine> findByPharmacyNameIgnoreCase(String pharmacyName);
    List<Medicine> findByCategoryIgnoreCase(String category);
}
