package com.medifinder.repository;

import com.medifinder.model.InventoryLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InventoryLogRepository extends JpaRepository<InventoryLog, Long> {
    List<InventoryLog> findByPharmacyIdOrderByCreatedAtDesc(Long pharmacyId);
    List<InventoryLog> findByTypeOrderByCreatedAtDesc(String type);
    List<InventoryLog> findAllByOrderByCreatedAtDesc();
}
