package com.medifinder.service;

import com.medifinder.model.Medicine;
import com.medifinder.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MedicineService {

    @Autowired
    private MedicineRepository medicineRepository;

    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    public Optional<Medicine> getMedicineById(Long id) {
        return medicineRepository.findById(id);
    }

    public List<Medicine> searchMedicines(String query) {
        if (query == null || query.trim().isEmpty()) {
            return medicineRepository.findAll();
        }
        return medicineRepository.findByNameContainingIgnoreCase(query.trim());
    }

    public List<Medicine> getMedicinesByPharmacy(Long pharmacyId) {
        return medicineRepository.findByPharmacyId(pharmacyId);
    }

    public List<Medicine> getMedicinesByPharmacyName(String pharmacyName) {
        return medicineRepository.findByPharmacyNameIgnoreCase(pharmacyName);
    }

    public Medicine addMedicine(Medicine medicine) {
        if (medicine.getId() == null) {
            medicine.setId(System.currentTimeMillis());
        }
        if (medicine.getStock() == null) {
            medicine.setStock(0);
        }
        if (medicine.getPharmacyUpiId() == null || medicine.getPharmacyUpiId().trim().isEmpty()) {
            medicine.setPharmacyUpiId("medifinder@upi");
        }
        return medicineRepository.save(medicine);
    }

    public Medicine updateMedicine(Long id, Medicine medicineDetails) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Medicine not found with ID: " + id));

        medicine.setName(medicineDetails.getName());
        medicine.setCompany(medicineDetails.getCompany());
        medicine.setPrice(medicineDetails.getPrice());
        medicine.setStock(medicineDetails.getStock());
        medicine.setExpiry(medicineDetails.getExpiry());
        if (medicineDetails.getCategory() != null) medicine.setCategory(medicineDetails.getCategory());
        if (medicineDetails.getDescription() != null) medicine.setDescription(medicineDetails.getDescription());
        if (medicineDetails.getImage() != null) medicine.setImage(medicineDetails.getImage());
        if (medicineDetails.getPharmacyUpiId() != null) medicine.setPharmacyUpiId(medicineDetails.getPharmacyUpiId());
        if (medicineDetails.getOpeningTime() != null) medicine.setOpeningTime(medicineDetails.getOpeningTime());
        if (medicineDetails.getClosingTime() != null) medicine.setClosingTime(medicineDetails.getClosingTime());

        return medicineRepository.save(medicine);
    }

    public boolean deductStock(Long medicineId, int quantity) {
        Optional<Medicine> medOpt = medicineRepository.findById(medicineId);
        if (medOpt.isPresent()) {
            Medicine med = medOpt.get();
            if (med.getStock() >= quantity) {
                med.setStock(med.getStock() - quantity);
                medicineRepository.save(med);
                return true;
            }
        }
        return false;
    }

    public void deleteMedicine(Long id) {
        medicineRepository.deleteById(id);
    }
}
