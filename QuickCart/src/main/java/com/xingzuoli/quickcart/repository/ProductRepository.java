package com.xingzuoli.quickcart.repository;

import com.xingzuoli.quickcart.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
