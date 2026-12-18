package com.medifinder.dto;

import java.util.Map;

public class DashboardSummaryDto {

    private long totalMedicines;
    private long totalPharmacies;
    private long totalCustomers;
    private long totalReservations;
    private long totalOrders;
    private double totalRevenue;
    private long openComplaints;
    private Map<String, Object> extraStats;

    public DashboardSummaryDto() {}

    public long getTotalMedicines() { return totalMedicines; }
    public void setTotalMedicines(long totalMedicines) { this.totalMedicines = totalMedicines; }

    public long getTotalPharmacies() { return totalPharmacies; }
    public void setTotalPharmacies(long totalPharmacies) { this.totalPharmacies = totalPharmacies; }

    public long getTotalCustomers() { return totalCustomers; }
    public void setTotalCustomers(long totalCustomers) { this.totalCustomers = totalCustomers; }

    public long getTotalReservations() { return totalReservations; }
    public void setTotalReservations(long totalReservations) { this.totalReservations = totalReservations; }

    public long getTotalOrders() { return totalOrders; }
    public void setTotalOrders(long totalOrders) { this.totalOrders = totalOrders; }

    public double getTotalRevenue() { return totalRevenue; }
    public void setTotalRevenue(double totalRevenue) { this.totalRevenue = totalRevenue; }

    public long getOpenComplaints() { return openComplaints; }
    public void setOpenComplaints(long openComplaints) { this.openComplaints = openComplaints; }

    public Map<String, Object> getExtraStats() { return extraStats; }
    public void setExtraStats(Map<String, Object> extraStats) { this.extraStats = extraStats; }
}
