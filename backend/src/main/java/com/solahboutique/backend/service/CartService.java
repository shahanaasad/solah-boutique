package com.solahboutique.backend.service;

import com.solahboutique.backend.dto.CartItemDto;
import com.solahboutique.backend.dto.CartRequest;
import com.solahboutique.backend.dto.ProductDto;
import com.solahboutique.backend.entity.CartItem;
import com.solahboutique.backend.entity.Product;
import com.solahboutique.backend.entity.User;
import com.solahboutique.backend.repository.CartItemRepository;
import com.solahboutique.backend.repository.ProductRepository;
import com.solahboutique.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public List<CartItemDto> getCartItems(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return cartItemRepository.findByUserId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public CartItemDto addToCart(String email, CartRequest request) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getStock() < request.getQuantity()) {
            throw new RuntimeException("Not enough stock available");
        }

        Optional<CartItem> existingItemOpt = cartItemRepository.findByUserIdAndProductId(user.getId(), product.getId());
        
        CartItem cartItem;
        if (existingItemOpt.isPresent()) {
            cartItem = existingItemOpt.get();
            int newQuantity = cartItem.getQuantity() + request.getQuantity();
            if (product.getStock() < newQuantity) {
                throw new RuntimeException("Not enough stock available for total quantity");
            }
            cartItem.setQuantity(newQuantity);
        } else {
            cartItem = CartItem.builder()
                    .user(user)
                    .product(product)
                    .quantity(request.getQuantity())
                    .build();
        }

        return mapToDto(cartItemRepository.save(cartItem));
    }

    @Transactional
    public CartItemDto updateCartItemQuantity(String email, Long cartItemId, Integer quantity) {
        User user = userRepository.findByEmail(email).orElseThrow();
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        if (!cartItem.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        if (cartItem.getProduct().getStock() < quantity) {
            throw new RuntimeException("Not enough stock available");
        }

        cartItem.setQuantity(quantity);
        return mapToDto(cartItemRepository.save(cartItem));
    }

    @Transactional
    public void removeCartItem(String email, Long cartItemId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        
        if (!cartItem.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        cartItemRepository.deleteById(cartItemId);
    }

    private CartItemDto mapToDto(CartItem cartItem) {
        Product p = cartItem.getProduct();
        ProductDto pDto = ProductDto.builder()
                .id(p.getId())
                .name(p.getName())
                .price(p.getPrice())
                .imageUrl(p.getImageUrl())
                .build();

        return CartItemDto.builder()
                .id(cartItem.getId())
                .product(pDto)
                .quantity(cartItem.getQuantity())
                .build();
    }
}
