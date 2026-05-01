package com.solahboutique.backend.controller;

import com.solahboutique.backend.dto.WishlistItemDto;
import com.solahboutique.backend.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @GetMapping
    public ResponseEntity<List<WishlistItemDto>> getWishlistItems(Authentication authentication) {
        return ResponseEntity.ok(wishlistService.getWishlistItems(authentication.getName()));
    }

    @PostMapping("/add")
    public ResponseEntity<WishlistItemDto> addToWishlist(
            Authentication authentication, 
            @RequestParam Long productId) {
        return ResponseEntity.ok(wishlistService.addToWishlist(authentication.getName(), productId));
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<Void> removeFromWishlist(
            Authentication authentication, 
            @PathVariable Long productId) {
        wishlistService.removeFromWishlist(authentication.getName(), productId);
        return ResponseEntity.ok().build();
    }
}
