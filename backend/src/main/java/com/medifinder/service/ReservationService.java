package com.medifinder.service;

import com.medifinder.model.Medicine;
import com.medifinder.model.Order;
import com.medifinder.model.Payment;
import com.medifinder.model.Reservation;
import com.medifinder.repository.MedicineRepository;
import com.medifinder.repository.OrderRepository;
import com.medifinder.repository.PaymentRepository;
import com.medifinder.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Reservation> getCustomerReservations(String email) {
        return reservationRepository.findByCustomerEmailIgnoreCaseOrderByCreatedAtDesc(email);
    }

    public List<Reservation> getPharmacyReservations(String pharmacyName) {
        return reservationRepository.findByPharmacyNameIgnoreCaseOrderByCreatedAtDesc(pharmacyName);
    }

    @Transactional
    public Reservation createReservation(Reservation reservation) {
        if (reservation.getId() == null || reservation.getId().trim().isEmpty()) {
            reservation.setId("RES-" + System.currentTimeMillis());
        }

        if (reservation.getReservationDate() == null || reservation.getReservationDate().trim().isEmpty()) {
            reservation.setReservationDate(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        }

        // Deduct inventory stock if medicineId exists
        if (reservation.getMedicineId() != null) {
            Optional<Medicine> medOpt = medicineRepository.findById(reservation.getMedicineId());
            medOpt.ifPresent(m -> {
                int currentStock = m.getStock() != null ? m.getStock() : 0;
                int reserveQty = reservation.getQuantity() != null ? reservation.getQuantity() : 1;
                m.setStock(Math.max(0, currentStock - reserveQty));
                medicineRepository.save(m);
            });
        }

        Reservation saved = reservationRepository.save(reservation);

        // Also create synchronized Order record for Admin fulfillment tracking
        try {
            Order order = new Order();
            order.setId("ORD-" + System.currentTimeMillis());
            order.setCustomer(reservation.getCustomer());
            order.setCustomerEmail(reservation.getCustomerEmail());
            order.setMobile(reservation.getMobile());
            order.setAddress(reservation.getCustomerAddress());
            order.setPharmacyName(reservation.getPharmacyName());
            order.setTotalAmount(reservation.getTotalAmount());
            order.setStatus("Processing");
            order.setPaymentMethod(reservation.getPaymentMethod());
            order.setItems(String.format("[{\"medicine\":\"%s\",\"qty\":%d,\"price\":%.2f}]",
                    reservation.getMedicine(), reservation.getQuantity(), reservation.getPrice()));
            order.setOrderDate(reservation.getReservationDate());
            orderRepository.save(order);

            // If payment was completed via UPI, record payment transaction
            if ("COMPLETED".equalsIgnoreCase(reservation.getPaymentStatus()) ||
                "UPI".equalsIgnoreCase(reservation.getPaymentMethod())) {
                Payment payment = new Payment();
                payment.setId("TXN-" + System.currentTimeMillis());
                payment.setReservationId(saved.getId());
                payment.setOrderId(order.getId());
                payment.setCustomerName(reservation.getCustomer());
                payment.setPharmacyName(reservation.getPharmacyName());
                payment.setAmount(reservation.getTotalAmount());
                payment.setMethod(reservation.getPaymentMethod());
                payment.setStatus("COMPLETED".equalsIgnoreCase(reservation.getPaymentStatus()) ? "Success" : "Pending");
                payment.setTransactionRef(reservation.getTransactionId() != null ? reservation.getTransactionId() : "UPI-DIRECT");
                payment.setPaymentDate(reservation.getReservationDate());
                paymentRepository.save(payment);
            }
        } catch (Exception ignored) {
            // Non-critical background sync
        }

        return saved;
    }

    public Reservation updateStatus(String id, String status) {
        Reservation res = reservationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Reservation not found: " + id));
        res.setStatus(status);
        return reservationRepository.save(res);
    }

    public Reservation updatePaymentStatus(String id, String paymentStatus, String transactionId) {
        Reservation res = reservationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Reservation not found: " + id));
        res.setPaymentStatus(paymentStatus);
        if (transactionId != null) res.setTransactionId(transactionId);
        return reservationRepository.save(res);
    }
}
