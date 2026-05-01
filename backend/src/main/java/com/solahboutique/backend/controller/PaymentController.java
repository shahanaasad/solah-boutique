package com.solahboutique.backend.controller;

import com.solahboutique.backend.dto.OrderRequest;
import com.solahboutique.backend.dto.PaymentOrderResponse;
import com.solahboutique.backend.dto.PaymentVerificationRequest;
import com.solahboutique.backend.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create-order")
    public ResponseEntity<PaymentOrderResponse> createOrder(
            Authentication authentication,
            @RequestBody OrderRequest request) {
        return ResponseEntity.ok(paymentService.createPaymentOrder(authentication.getName(), request));
    }

    @PostMapping("/verify")
    public ResponseEntity<String> verifyPayment(@RequestBody PaymentVerificationRequest request) {
        paymentService.verifyPayment(request);
        return ResponseEntity.ok("Payment verified successfully");
    }
}
