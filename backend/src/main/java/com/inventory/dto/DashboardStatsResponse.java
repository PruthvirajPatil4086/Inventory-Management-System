package com.inventory.dto;

public class DashboardStatsResponse {

    private long totalProducts;
    private long totalStockQuantity;
    private long totalSuppliers;
    private double totalSales;

    public DashboardStatsResponse() {
    }

    public DashboardStatsResponse(long totalProducts, long totalStockQuantity, long totalSuppliers, double totalSales) {
        this.totalProducts = totalProducts;
        this.totalStockQuantity = totalStockQuantity;
        this.totalSuppliers = totalSuppliers;
        this.totalSales = totalSales;
    }

    public long getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(long totalProducts) {
        this.totalProducts = totalProducts;
    }

    public long getTotalStockQuantity() {
        return totalStockQuantity;
    }

    public void setTotalStockQuantity(long totalStockQuantity) {
        this.totalStockQuantity = totalStockQuantity;
    }

    public long getTotalSuppliers() {
        return totalSuppliers;
    }

    public void setTotalSuppliers(long totalSuppliers) {
        this.totalSuppliers = totalSuppliers;
    }

    public double getTotalSales() {
        return totalSales;
    }

    public void setTotalSales(double totalSales) {
        this.totalSales = totalSales;
    }
}
