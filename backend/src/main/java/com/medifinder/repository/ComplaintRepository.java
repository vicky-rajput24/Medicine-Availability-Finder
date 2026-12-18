package com.medifinder.repository;

import com.medifinder.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, String> {
    List<Complaint> findAllByOrderByCreatedAtDesc();
    List<Complaint> findByStatus(String status);
    long countByStatus(String status);
}
