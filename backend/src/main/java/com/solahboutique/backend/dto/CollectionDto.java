package com.solahboutique.backend.dto;

import com.solahboutique.backend.entity.GridSpan;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CollectionDto {
    private Long id;
    private String title;
    private String subtitle;
    private String imageUrl;
    private GridSpan gridSpan;
    private String categoryName;
    private Integer displayOrder;
}
