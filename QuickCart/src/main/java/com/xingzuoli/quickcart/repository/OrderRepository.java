package com.xingzuoli.quickcart.repository;

import com.xingzuoli.quickcart.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
}
