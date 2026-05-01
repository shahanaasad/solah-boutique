package com.solahboutique.backend.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class DashboardStatsDto {
    private long totalOrders;
    private BigDecimal totalRevenue;
    private long totalUsers;
}
