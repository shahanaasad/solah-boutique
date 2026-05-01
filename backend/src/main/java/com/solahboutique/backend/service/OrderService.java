package com.solahboutique.backend.service;

import com.solahboutique.backend.dto.AddressDto;
import com.solahboutique.backend.dto.OrderDto;
import com.solahboutique.backend.dto.OrderItemDto;
import com.solahboutique.backend.dto.OrderRequest;
import com.solahboutique.backend.entity.*;
import com.solahboutique.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final AddressRepository addressRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    @Transactional
    public OrderDto createOrder(String email, OrderRequest request) {
        User user = userRepository.findByEmail(email).orElseThrow();
        List<CartItem> cartItems = cartItemRepository.findByUserId(user.getId());

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        // Validate stock and calculate total price
        BigDecimal totalPrice = BigDecimal.ZERO;
        for (CartItem item : cartItems) {
            Product product = item.getProduct();
            if (product.getStock() < item.getQuantity()) {
                throw new RuntimeException("Not enough stock for product: " + product.getName());
            }
            totalPrice = totalPrice.add(product.getPrice().multiply(new BigDecimal(item.getQuantity())));
            
            // Deduct stock
            product.setStock(product.getStock() - item.getQuantity());
            productRepository.save(product);
        }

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

        // Create Order
        Order order = Order.builder()
                .user(user)
                .address(address)
                .totalPrice(totalPrice)
                .status(Order.OrderStatus.PLACED)
                .build();

        // Create Order Items
        for (CartItem item : cartItems) {
            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .product(item.getProduct())
                    .quantity(item.getQuantity())
                    .price(item.getProduct().getPrice())
                    .build();
            order.getItems().add(orderItem);
        }

        orderRepository.save(order);

        // Send Email Notification
        emailService.sendOrderPlacedEmail(user.getEmail(), order);

        // Clear Cart
        for (CartItem item : cartItems) {
            cartItemRepository.delete(item);
        }

        return mapToDto(order);
    }

    public List<OrderDto> getMyOrders(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public Page<OrderDto> getAllOrders(Pageable pageable) {
        return orderRepository.findAllByOrderByCreatedAtDesc(pageable)
                .map(this::mapToDto);
    }

    public OrderDto getOrderById(String email, Long orderId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Order order = orderRepository.findById(orderId).orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (!order.getUser().getId().equals(user.getId()) && user.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Unauthorized");
        }

        return mapToDto(order);
    }

    @Transactional
    public OrderDto updateOrderStatus(Long orderId, String statusStr) {
        Order order = orderRepository.findById(orderId).orElseThrow(() -> new RuntimeException("Order not found"));
        try {
            Order.OrderStatus newStatus = Order.OrderStatus.valueOf(statusStr.toUpperCase());
            
            if (!order.getStatus().equals(newStatus)) {
                order.setStatus(newStatus);
                order.setUpdatedAt(java.time.LocalDateTime.now());
                order = orderRepository.save(order);

                // Send Email Notification based on status
                if (newStatus == Order.OrderStatus.SHIPPED) {
                    emailService.sendOrderShippedEmail(order.getUser().getEmail(), order);
                } else if (newStatus == Order.OrderStatus.DELIVERED) {
                    emailService.sendOrderDeliveredEmail(order.getUser().getEmail(), order);
                }
            }
            
            return mapToDto(order);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid status");
        }
    }

    private OrderDto mapToDto(Order order) {
        Address a = order.getAddress();
        AddressDto addressDto = AddressDto.builder()
                .id(a.getId())
                .fullName(a.getFullName())
                .phone(a.getPhone())
                .addressLine(a.getAddressLine())
                .city(a.getCity())
                .state(a.getState())
                .pincode(a.getPincode())
                .build();

        List<OrderItemDto> itemDtos = order.getItems().stream().map(item -> OrderItemDto.builder()
                .id(item.getId())
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .productImageUrl(item.getProduct().getImageUrl())
                .quantity(item.getQuantity())
                .price(item.getPrice())
                .build()).collect(Collectors.toList());

        return OrderDto.builder()
                .id(order.getId())
                .totalPrice(order.getTotalPrice())
                .status(order.getStatus().name())
                .createdAt(order.getCreatedAt())
                .address(addressDto)
                .items(itemDtos)
                .build();
    }
}
