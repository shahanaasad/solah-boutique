package com.solahboutique.backend.service;

import com.solahboutique.backend.dto.ProductDto;
import com.solahboutique.backend.dto.WishlistItemDto;
import com.solahboutique.backend.entity.Product;
import com.solahboutique.backend.entity.User;
import com.solahboutique.backend.entity.WishlistItem;
import com.solahboutique.backend.repository.ProductRepository;
import com.solahboutique.backend.repository.UserRepository;
import com.solahboutique.backend.repository.WishlistItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistItemRepository wishlistItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public List<WishlistItemDto> getWishlistItems(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return wishlistItemRepository.findByUserId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public WishlistItemDto addToWishlist(String email, Long productId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Optional<WishlistItem> existingItemOpt = wishlistItemRepository.findByUserIdAndProductId(user.getId(), product.getId());
        
        if (existingItemOpt.isPresent()) {
            return mapToDto(existingItemOpt.get());
        }

        WishlistItem item = WishlistItem.builder()
                .user(user)
                .product(product)
                .build();

        return mapToDto(wishlistItemRepository.save(item));
    }

    @Transactional
    public void removeFromWishlist(String email, Long productId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        wishlistItemRepository.deleteByUserIdAndProductId(user.getId(), productId);
    }

    private WishlistItemDto mapToDto(WishlistItem item) {
        Product p = item.getProduct();
        ProductDto pDto = ProductDto.builder()
                .id(p.getId())
                .name(p.getName())
                .price(p.getPrice())
                .imageUrl(p.getImageUrl())
                .build();

        return WishlistItemDto.builder()
                .id(item.getId())
                .product(pDto)
                .build();
    }
}
