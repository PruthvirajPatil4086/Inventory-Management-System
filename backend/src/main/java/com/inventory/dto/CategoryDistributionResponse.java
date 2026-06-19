package com.inventory.dto;

public class CategoryDistributionResponse {

    private String category;
    private long quantity;

    public CategoryDistributionResponse() {
    }

    public CategoryDistributionResponse(String category, long quantity) {
        this.category = category;
        this.quantity = quantity;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public long getQuantity() {
        return quantity;
    }

    public void setQuantity(long quantity) {
        this.quantity = quantity;
    }
}
