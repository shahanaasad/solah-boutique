package com.solahboutique.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PaymentOrderResponse {
    private String orderId;
    private Integer amount;
    private String currency;
    private Long dbOrderId;
}
