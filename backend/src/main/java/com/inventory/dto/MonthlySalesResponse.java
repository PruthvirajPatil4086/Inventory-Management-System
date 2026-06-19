package com.inventory.dto;

public class MonthlySalesResponse {

    private String month;
    private int year;
    private double totalAmount;

    public MonthlySalesResponse() {
    }

    public MonthlySalesResponse(String month, int year, double totalAmount) {
        this.month = month;
        this.year = year;
        this.totalAmount = totalAmount;
    }

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }
}
