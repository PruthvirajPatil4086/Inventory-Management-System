package com.inventory.dto;

public class TopSellingProductResponse {

    private String productName;
    private long totalQuantitySold;

    public TopSellingProductResponse() {
    }

    public TopSellingProductResponse(String productName, long totalQuantitySold) {
        this.productName = productName;
        this.totalQuantitySold = totalQuantitySold;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public long getTotalQuantitySold() {
        return totalQuantitySold;
    }

    public void setTotalQuantitySold(long totalQuantitySold) {
        this.totalQuantitySold = totalQuantitySold;
    }
}
