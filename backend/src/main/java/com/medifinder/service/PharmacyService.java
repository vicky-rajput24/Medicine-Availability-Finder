package com.medifinder.service;

import com.medifinder.model.Pharmacy;
import com.medifinder.repository.PharmacyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PharmacyService {

    @Autowired
    private PharmacyRepository pharmacyRepository;

    public List<Pharmacy> getAllPharmacies() {
        return pharmacyRepository.findAll();
    }

    public Optional<Pharmacy> getPharmacyById(Long id) {
        return pharmacyRepository.findById(id);
    }

    public Pharmacy savePharmacy(Pharmacy pharmacy) {
        if (pharmacy.getPharmacyCode() == null || pharmacy.getPharmacyCode().trim().isEmpty()) {
            pharmacy.setPharmacyCode("PHARM-" + System.currentTimeMillis());
        }
        if (pharmacy.getStatus() == null) {
            pharmacy.setStatus("ACTIVE");
        }
        return pharmacyRepository.save(pharmacy);
    }

    public Pharmacy updatePharmacyStatus(Long id, String status) {
        Pharmacy pharmacy = pharmacyRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Pharmacy not found with ID: " + id));
        pharmacy.setStatus(status);
        return pharmacyRepository.save(pharmacy);
    }

    public void deletePharmacy(Long id) {
        pharmacyRepository.deleteById(id);
    }
}
