package com.medifinder.service;

import com.medifinder.model.InventoryLog;
import com.medifinder.repository.InventoryLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private InventoryLogRepository inventoryLogRepository;

    public List<InventoryLog> getAllLogs() {
        return inventoryLogRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<InventoryLog> getPharmacyLogs(Long pharmacyId) {
        return inventoryLogRepository.findByPharmacyIdOrderByCreatedAtDesc(pharmacyId);
    }

    public InventoryLog recordSale(InventoryLog log) {
        log.setType("SALE");
        return inventoryLogRepository.save(log);
    }

    public InventoryLog recordPurchase(InventoryLog log) {
        log.setType("PURCHASE");
        return inventoryLogRepository.save(log);
    }
}
