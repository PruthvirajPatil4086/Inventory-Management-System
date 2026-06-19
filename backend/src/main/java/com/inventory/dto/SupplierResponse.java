package com.inventory.dto;

public class SupplierResponse {

    private Long id;
    private String supplierName;
    private String email;
    private String phone;

    public SupplierResponse() {
    }

    public SupplierResponse(Long id, String supplierName, String email, String phone) {
        this.id = id;
        this.supplierName = supplierName;
        this.email = email;
        this.phone = phone;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }
}
