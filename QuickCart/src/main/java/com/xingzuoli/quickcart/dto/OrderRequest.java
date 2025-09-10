package com.xingzuoli.quickcart.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderRequest {
    private Long customerId;
    private Long productId;
    private int quantity;
}
