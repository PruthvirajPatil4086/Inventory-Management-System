package com.inventory.controller;

import com.inventory.dto.CategoryDistributionResponse;
import com.inventory.dto.DashboardStatsResponse;
import com.inventory.dto.MonthlySalesResponse;
import com.inventory.dto.SaleRequest;
import com.inventory.dto.TopSellingProductResponse;
import com.inventory.entity.Sale;
import com.inventory.service.SaleService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SaleController {

    private final SaleService saleService;

    public SaleController(SaleService saleService) {
        this.saleService = saleService;
    }

    @PostMapping("/sales")
    public ResponseEntity<Sale> recordSale(@Valid @RequestBody SaleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(saleService.recordSale(request));
    }

    @GetMapping("/dashboard/stats")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats() {
        return ResponseEntity.ok(saleService.getDashboardStats());
    }

    @GetMapping("/reports/sales/monthly")
    public ResponseEntity<List<MonthlySalesResponse>> getMonthlySalesSummary() {
        return ResponseEntity.ok(saleService.getMonthlySalesSummary());
    }

    @GetMapping("/reports/sales/top-products")
    public ResponseEntity<List<TopSellingProductResponse>> getTopSellingProducts() {
        return ResponseEntity.ok(saleService.getTopSellingProducts());
    }

    @GetMapping("/reports/category-distribution")
    public ResponseEntity<List<CategoryDistributionResponse>> getCategoryDistribution() {
        return ResponseEntity.ok(saleService.getCategoryDistribution());
    }
}
