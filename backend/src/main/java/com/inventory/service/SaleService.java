package com.inventory.service;

import com.inventory.dto.CategoryDistributionResponse;
import com.inventory.dto.DashboardStatsResponse;
import com.inventory.dto.MonthlySalesResponse;
import com.inventory.dto.SaleRequest;
import com.inventory.dto.TopSellingProductResponse;
import com.inventory.entity.Product;
import com.inventory.entity.Sale;
import com.inventory.exception.BadRequestException;
import com.inventory.repository.ProductRepository;
import com.inventory.repository.SaleRepository;
import com.inventory.repository.SupplierRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.Month;
import java.time.format.TextStyle;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final ProductService productService;
    private final ProductRepository productRepository;
    private final SupplierRepository supplierRepository;

    public SaleService(SaleRepository saleRepository,
                       ProductService productService,
                       ProductRepository productRepository,
                       SupplierRepository supplierRepository) {
        this.saleRepository = saleRepository;
        this.productService = productService;
        this.productRepository = productRepository;
        this.supplierRepository = supplierRepository;
    }

    @Transactional
    public Sale recordSale(SaleRequest request) {
        Product product = productService.findProductById(request.getProductId());

        if (product.getQuantity() < request.getQuantitySold()) {
            throw new BadRequestException("Insufficient stock. Available: " + product.getQuantity());
        }

        double totalAmount = product.getPrice() * request.getQuantitySold();

        Sale sale = new Sale();
        sale.setProduct(product);
        sale.setQuantitySold(request.getQuantitySold());
        sale.setTotalAmount(totalAmount);
        sale.setSaleDate(request.getSaleDate() != null ? request.getSaleDate() : LocalDate.now());

        product.setQuantity(product.getQuantity() - request.getQuantitySold());

        return saleRepository.save(sale);
    }

    public DashboardStatsResponse getDashboardStats() {
        long totalProducts = productRepository.count();
        long totalStockQuantity = productRepository.findAll().stream()
                .mapToLong(p -> p.getQuantity())
                .sum();
        long totalSuppliers = supplierRepository.count();
        double totalSales = saleRepository.findAll().stream()
                .mapToDouble(Sale::getTotalAmount)
                .sum();

        return new DashboardStatsResponse(totalProducts, totalStockQuantity, totalSuppliers, totalSales);
    }

    public List<MonthlySalesResponse> getMonthlySalesSummary() {
        return saleRepository.getMonthlySalesSummary().stream()
                .map(row -> {
                    int month = ((Number) row[0]).intValue();
                    int year = ((Number) row[1]).intValue();
                    double total = ((Number) row[2]).doubleValue();
                    String monthName = Month.of(month).getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                    return new MonthlySalesResponse(monthName + " " + year, year, total);
                })
                .collect(Collectors.toList());
    }

    public List<TopSellingProductResponse> getTopSellingProducts() {
        return saleRepository.getTopSellingProducts().stream()
                .map(row -> new TopSellingProductResponse(
                        (String) row[0],
                        ((Number) row[1]).longValue()
                ))
                .collect(Collectors.toList());
    }

    public List<CategoryDistributionResponse> getCategoryDistribution() {
        return productRepository.getCategoryDistribution().stream()
                .map(row -> new CategoryDistributionResponse(
                        (String) row[0],
                        ((Number) row[1]).longValue()
                ))
                .collect(Collectors.toList());
    }
}
