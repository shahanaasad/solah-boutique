package com.solahboutique.backend.controller;

import com.solahboutique.backend.dto.DashboardStatsDto;
import com.solahboutique.backend.entity.Order;
import com.solahboutique.backend.repository.OrderRepository;
import com.solahboutique.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import com.solahboutique.backend.dto.CategoryDto;
import com.solahboutique.backend.dto.CollectionDto;
import com.solahboutique.backend.service.ProductService;
import com.solahboutique.backend.service.CollectionService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.HashMap;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductService productService;
    private final CollectionService collectionService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        long totalUsers = userRepository.count();
        long totalOrders = orderRepository.count();
        
        BigDecimal totalRevenue = orderRepository.sumTotalPriceByStatusNotIn(List.of(Order.OrderStatus.FAILED, Order.OrderStatus.CANCELLED));
        if (totalRevenue == null) {
            totalRevenue = BigDecimal.ZERO;
        }

        DashboardStatsDto stats = DashboardStatsDto.builder()
                .totalUsers(totalUsers)
                .totalOrders(totalOrders)
                .totalRevenue(totalRevenue)
                .build();

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> getAnalytics() {
        List<Order> allOrders = orderRepository.findAll();
        
        // 1. Order Status Distribution (Pie Chart)
        Map<String, Long> statusCounts = allOrders.stream()
                .collect(Collectors.groupingBy(o -> o.getStatus().name(), Collectors.counting()));
                
        // 2. Revenue Over Time (Line Chart)
        // Grouping by yyyy-MM-dd
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        Map<String, BigDecimal> revenueByDate = allOrders.stream()
                .filter(o -> o.getStatus() != Order.OrderStatus.FAILED && o.getStatus() != Order.OrderStatus.CANCELLED)
                .collect(Collectors.toMap(
                        o -> o.getCreatedAt().format(formatter),
                        Order::getTotalPrice,
                        BigDecimal::add
                ));

        Map<String, Object> response = new HashMap<>();
        response.put("statusData", statusCounts);
        response.put("revenueData", revenueByDate);

        return ResponseEntity.ok(response);
    }

    // --- Category Management ---

    @PostMapping("/categories")
    public ResponseEntity<CategoryDto> createCategory(@RequestBody CategoryDto dto) {
        return ResponseEntity.ok(productService.createCategory(dto));
    }

    @PutMapping("/categories/{id}")
    public ResponseEntity<CategoryDto> updateCategory(@PathVariable Long id, @RequestBody CategoryDto dto) {
        return ResponseEntity.ok(productService.updateCategory(id, dto));
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<?> deleteCategory(@PathVariable Long id) {
        productService.deleteCategory(id);
        return ResponseEntity.ok().build();
    }

    // --- Collection Management ---

    @PostMapping("/collections")
    public ResponseEntity<CollectionDto> createCollection(@RequestBody CollectionDto dto) {
        return ResponseEntity.ok(collectionService.createCollection(dto));
    }

    @PutMapping("/collections/{id}")
    public ResponseEntity<CollectionDto> updateCollection(@PathVariable Long id, @RequestBody CollectionDto dto) {
        return ResponseEntity.ok(collectionService.updateCollection(id, dto));
    }

    @DeleteMapping("/collections/{id}")
    public ResponseEntity<?> deleteCollection(@PathVariable Long id) {
        collectionService.deleteCollection(id);
        return ResponseEntity.ok().build();
    }
}
