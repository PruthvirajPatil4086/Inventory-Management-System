package com.inventory.repository;

import com.inventory.entity.Sale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SaleRepository extends JpaRepository<Sale, Long> {

    @Query("SELECT FUNCTION('MONTH', s.saleDate), FUNCTION('YEAR', s.saleDate), SUM(s.totalAmount) " +
           "FROM Sale s GROUP BY FUNCTION('YEAR', s.saleDate), FUNCTION('MONTH', s.saleDate) " +
           "ORDER BY FUNCTION('YEAR', s.saleDate), FUNCTION('MONTH', s.saleDate)")
    List<Object[]> getMonthlySalesSummary();

    @Query("SELECT s.product.productName, SUM(s.quantitySold) FROM Sale s " +
           "GROUP BY s.product.productName ORDER BY SUM(s.quantitySold) DESC")
    List<Object[]> getTopSellingProducts();
}
