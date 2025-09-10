package com.xingzuoli.quickcart.service;

import com.xingzuoli.quickcart.entity.Customer;
import com.xingzuoli.quickcart.entity.Order;
import com.xingzuoli.quickcart.entity.OrderItem;
import com.xingzuoli.quickcart.entity.Product;
import com.xingzuoli.quickcart.repository.CustomerRepository;
import com.xingzuoli.quickcart.repository.OrderRepository;
import com.xingzuoli.quickcart.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;

    @Transactional
    public Order createOrder(Long customerId, Long productId, int quantity) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getStockQty() < quantity) {
            throw new RuntimeException("Not enough stock");
        }

        // update stock
        product.setStockQty(product.getStockQty() - quantity);
        productRepository.save(product); // ensure stock is updated

        // create order
        Order order = new Order();
        order.setCustomer(customer);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("Pending");

        // create order item
        OrderItem item = new OrderItem();
        item.setProduct(product);
        item.setQuantity(quantity);
        item.setOrder(order);

        // calculate total price
        double total = product.getPrice() * quantity;
        order.setTotalPrice(total);

        // add item to order
        order.getItems().add(item);

        return orderRepository.save(order);
    }

    @Transactional
    public Order updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(status);
        return orderRepository.save(order);
    }
}
