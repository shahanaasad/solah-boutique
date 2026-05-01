package com.solahboutique.backend.service;

import com.solahboutique.backend.dto.CollectionDto;
import com.solahboutique.backend.entity.Collection;
import com.solahboutique.backend.repository.CollectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CollectionService {

    private final CollectionRepository collectionRepository;

    public List<CollectionDto> getAllCollections() {
        return collectionRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public CollectionDto createCollection(CollectionDto dto) {
        Collection collection = mapToEntity(dto);
        Collection saved = collectionRepository.save(collection);
        return mapToDto(saved);
    }

    public CollectionDto updateCollection(Long id, CollectionDto dto) {
        Collection collection = collectionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Collection not found"));
        
        collection.setTitle(dto.getTitle());
        collection.setSubtitle(dto.getSubtitle());
        collection.setImageUrl(dto.getImageUrl());
        collection.setGridSpan(dto.getGridSpan());
        collection.setCategoryName(dto.getCategoryName());
        collection.setDisplayOrder(dto.getDisplayOrder());

        return mapToDto(collectionRepository.save(collection));
    }

    public void deleteCollection(Long id) {
        collectionRepository.deleteById(id);
    }

    private CollectionDto mapToDto(Collection collection) {
        return CollectionDto.builder()
                .id(collection.getId())
                .title(collection.getTitle())
                .subtitle(collection.getSubtitle())
                .imageUrl(collection.getImageUrl())
                .gridSpan(collection.getGridSpan())
                .categoryName(collection.getCategoryName())
                .displayOrder(collection.getDisplayOrder())
                .build();
    }

    private Collection mapToEntity(CollectionDto dto) {
        return Collection.builder()
                .title(dto.getTitle())
                .subtitle(dto.getSubtitle())
                .imageUrl(dto.getImageUrl())
                .gridSpan(dto.getGridSpan())
                .categoryName(dto.getCategoryName())
                .displayOrder(dto.getDisplayOrder())
                .build();
    }
}
