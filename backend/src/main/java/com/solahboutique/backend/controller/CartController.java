package com.solahboutique.backend.controller;

import com.solahboutique.backend.dto.CartItemDto;
import com.solahboutique.backend.dto.CartRequest;
import com.solahboutique.backend.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<List<CartItemDto>> getCartItems(Authentication authentication) {
        return ResponseEntity.ok(cartService.getCartItems(authentication.getName()));
    }

    @PostMapping("/add")
    public ResponseEntity<CartItemDto> addToCart(
            Authentication authentication, 
            @RequestBody CartRequest request) {
        return ResponseEntity.ok(cartService.addToCart(authentication.getName(), request));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<CartItemDto> updateCartItem(
            Authentication authentication, 
            @PathVariable Long id, 
            @RequestParam Integer quantity) {
        return ResponseEntity.ok(cartService.updateCartItemQuantity(authentication.getName(), id, quantity));
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<Void> removeCartItem(
            Authentication authentication, 
            @PathVariable Long id) {
        cartService.removeCartItem(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }
}
