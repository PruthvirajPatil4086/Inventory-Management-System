package com.inventory.service;

import com.inventory.dto.PurchaseOrderRequest;
import com.inventory.dto.PurchaseOrderResponse;
import com.inventory.entity.Product;
import com.inventory.entity.PurchaseOrder;
import com.inventory.entity.Supplier;
import com.inventory.repository.PurchaseOrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PurchaseOrderService {

    private final PurchaseOrderRepository purchaseOrderRepository;
    private final ProductService productService;
    private final SupplierService supplierService;

    public PurchaseOrderService(PurchaseOrderRepository purchaseOrderRepository,
                                ProductService productService,
                                SupplierService supplierService) {
        this.purchaseOrderRepository = purchaseOrderRepository;
        this.productService = productService;
        this.supplierService = supplierService;
    }

    @Transactional
    public PurchaseOrderResponse createPurchaseOrder(PurchaseOrderRequest request) {
        Product product = productService.findProductById(request.getProductId());
        Supplier supplier = supplierService.findSupplierById(request.getSupplierId());

        PurchaseOrder order = new PurchaseOrder();
        order.setProduct(product);
        order.setSupplier(supplier);
        order.setQuantity(request.getQuantity());
        order.setOrderDate(request.getOrderDate() != null ? request.getOrderDate() : LocalDate.now());

        product.setQuantity(product.getQuantity() + request.getQuantity());

        PurchaseOrder saved = purchaseOrderRepository.save(order);
        return mapToResponse(saved);
    }

    public List<PurchaseOrderResponse> getAllPurchaseOrders() {
        return purchaseOrderRepository.findAllByOrderByOrderDateDesc().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PurchaseOrderResponse mapToResponse(PurchaseOrder order) {
        return new PurchaseOrderResponse(
                order.getId(),
                order.getProduct().getId(),
                order.getProduct().getProductName(),
                order.getSupplier().getId(),
                order.getSupplier().getSupplierName(),
                order.getQuantity(),
                order.getOrderDate()
        );
    }
}
