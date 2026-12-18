package com.medifinder.service;

import com.medifinder.model.Payment;
import com.medifinder.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    public List<Payment> getAllPayments() {
        return paymentRepository.findAllByOrderByCreatedAtDesc();
    }

    public Payment recordPayment(Payment payment) {
        if (payment.getId() == null || payment.getId().trim().isEmpty()) {
            payment.setId("TXN-" + System.currentTimeMillis());
        }
        return paymentRepository.save(payment);
    }

    public Payment updatePaymentStatus(String id, String status) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Payment record not found: " + id));
        payment.setStatus(status);
        return paymentRepository.save(payment);
    }
}
