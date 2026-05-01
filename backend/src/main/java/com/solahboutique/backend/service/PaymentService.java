package com.solahboutique.backend.service;

import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import com.solahboutique.backend.dto.OrderRequest;
import com.solahboutique.backend.dto.PaymentOrderResponse;
import com.solahboutique.backend.dto.PaymentVerificationRequest;
import com.solahboutique.backend.entity.Address;
import com.solahboutique.backend.entity.CartItem;
import com.solahboutique.backend.entity.Order;
import com.solahboutique.backend.entity.OrderItem;
import com.solahboutique.backend.entity.Product;
import com.solahboutique.backend.entity.User;
import com.solahboutique.backend.repository.AddressRepository;
import com.solahboutique.backend.repository.CartItemRepository;
import com.solahboutique.backend.repository.OrderRepository;
import com.solahboutique.backend.repository.ProductRepository;
import com.solahboutique.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final OrderRepository orderRepository;
    private final AddressRepository addressRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Value("${razorpay.api.key}")
    private String razorpayKey;

    @Value("${razorpay.api.secret}")
    private String razorpaySecret;

    @Transactional
    public PaymentOrderResponse createPaymentOrder(String email, OrderRequest request) {
        try {
            User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
            List<CartItem> cartItems = cartItemRepository.findByUserId(user.getId());

            if (cartItems.isEmpty()) {
                throw new RuntimeException("Cart is empty");
            }

            BigDecimal totalPrice = BigDecimal.ZERO;
            for (CartItem item : cartItems) {
                if (item.getProduct().getStock() < item.getQuantity()) {
                    throw new RuntimeException("Not enough stock for product: " + item.getProduct().getName());
                }
                totalPrice = totalPrice.add(item.getProduct().getPrice().multiply(new BigDecimal(item.getQuantity())));
            }

            // MOCK RAZORPAY ORDER GENERATION
            int amountInPaise = totalPrice.multiply(new BigDecimal(100)).intValue();
            String razorpayOrderId = "mock_order_" + System.currentTimeMillis();

            // Save Address
            Address address = Address.builder()
                    .user(user)
                    .fullName(request.getAddress().getFullName())
                    .phone(request.getAddress().getPhone())
                    .addressLine(request.getAddress().getAddressLine())
                    .city(request.getAddress().getCity())
                    .state(request.getAddress().getState())
                    .pincode(request.getAddress().getPincode())
                    .build();
            addressRepository.save(address);

            // Save Order locally with PENDING_PAYMENT status
            Order localOrder = Order.builder()
                    .user(user)
                    .address(address)
                    .totalPrice(totalPrice)
                    .status(Order.OrderStatus.PENDING_PAYMENT)
                    .paymentStatus("PENDING")
                    .razorpayOrderId(razorpayOrderId)
                    .build();

            for (CartItem item : cartItems) {
                OrderItem orderItem = OrderItem.builder()
                        .order(localOrder)
                        .product(item.getProduct())
                        .quantity(item.getQuantity())
                        .price(item.getProduct().getPrice())
                        .build();
                localOrder.getItems().add(orderItem);
            }

            orderRepository.save(localOrder);

            return PaymentOrderResponse.builder()
                    .orderId(razorpayOrderId)
                    .amount(amountInPaise)
                    .currency("INR")
                    .dbOrderId(localOrder.getId())
                    .build();

        } catch (Exception e) {
            throw new RuntimeException("Error creating payment order: " + e.getMessage());
        }
    }

    @Transactional
    public void verifyPayment(PaymentVerificationRequest request) {
        try {
            // Verify Signature
            // MOCK VERIFICATION (Always true for testing)
            boolean isValid = true;

            Order order = orderRepository.findByRazorpayOrderId(request.getRazorpayOrderId())
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            if (order.getStatus() == Order.OrderStatus.PLACED || "SUCCESS".equals(order.getPaymentStatus())) {
                throw new RuntimeException("Payment has already been verified for this order");
            }

            if (isValid) {
                order.setStatus(Order.OrderStatus.PLACED);
                order.setPaymentId(request.getRazorpayPaymentId());
                order.setPaymentSignature(request.getRazorpaySignature());
                order.setPaymentStatus("SUCCESS");
                
                // Deduct stock
                for (OrderItem item : order.getItems()) {
                    Product product = item.getProduct();
                    if (product.getStock() >= item.getQuantity()) {
                        product.setStock(product.getStock() - item.getQuantity());
                        productRepository.save(product);
                    } else {
                        // Edge case if stock changed during checkout
                        throw new RuntimeException("Stock unavailable for product: " + product.getName());
                    }
                }
                
                // Clear Cart
                List<CartItem> cartItems = cartItemRepository.findByUserId(order.getUser().getId());
                cartItemRepository.deleteAll(cartItems);

            } else {
                order.setStatus(Order.OrderStatus.FAILED);
                order.setPaymentStatus("FAILED");
                throw new RuntimeException("Payment signature verification failed");
            }
            orderRepository.save(order);

        } catch (Exception e) {
            throw new RuntimeException("Error verifying payment: " + e.getMessage());
        }
    }
}
