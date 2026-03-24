package com.example.ecommerce.service;

import com.example.ecommerce.dto.ProductDTO;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    // ─── Read ─────────────────────────────────────────────────────────────────

    public List<ProductDTO> getAllProducts() {
        List<ProductDTO> products = productRepository.findAll()
                .stream().map(this::toDTO).collect(Collectors.toList());
        
        if (products.isEmpty()) {
            return getFallbackProducts();
        }
        return products;
    }

    private List<ProductDTO> getFallbackProducts() {
        ProductDTO p1 = new ProductDTO();
        p1.setId(1L); p1.setName("iPhone 13"); p1.setCategory("Electronics"); p1.setPrice(new BigDecimal("799.00"));
        p1.setDescription("High-end smartphone with A15 Bionic chip.");
        p1.setImageUrl("https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500");
        p1.setStock(50);

        ProductDTO p2 = new ProductDTO();
        p2.setId(2L); p2.setName("Samsung Galaxy S21"); p2.setCategory("Electronics"); p2.setPrice(new BigDecimal("699.00"));
        p2.setDescription("Power-packed Android smartphone.");
        p2.setImageUrl("https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500");
        p2.setStock(30);

        ProductDTO p3 = new ProductDTO();
        p3.setId(3L); p3.setName("MacBook Pro"); p3.setCategory("Electronics"); p3.setPrice(new BigDecimal("1299.00"));
        p3.setDescription("High-performance laptop for professionals.");
        p3.setImageUrl("https://images.unsplash.com/photo-1517336714460-45788a1f4b82?w=500");
        p3.setStock(15);

        return Arrays.asList(p1, p2, p3);
    }

    public ProductDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return toDTO(product);
    }

    public List<ProductDTO> searchProducts(String name) {
        return productRepository.findByNameContainingIgnoreCase(name)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<ProductDTO> getProductsByCategory(String category) {
        return productRepository.findByCategory(category)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    // ─── Write (Admin only) ───────────────────────────────────────────────────

    public ProductDTO createProduct(ProductDTO dto) {
        Product product = toEntity(dto);
        return toDTO(productRepository.save(product));
    }

    public ProductDTO updateProduct(Long id, ProductDTO dto) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));

        existing.setName(dto.getName());
        existing.setDescription(dto.getDescription());
        existing.setPrice(dto.getPrice());
        existing.setImageUrl(dto.getImageUrl());
        existing.setCategory(dto.getCategory());
        if (dto.getStock() != null) existing.setStock(dto.getStock());

        return toDTO(productRepository.save(existing));
    }

    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    // ─── Mappers ──────────────────────────────────────────────────────────────

    private ProductDTO toDTO(Product p) {
        ProductDTO dto = new ProductDTO();
        dto.setId(p.getId());
        dto.setName(p.getName());
        dto.setDescription(p.getDescription());
        dto.setPrice(p.getPrice());
        dto.setImageUrl(p.getImageUrl());
        dto.setCategory(p.getCategory());
        dto.setStock(p.getStock());
        return dto;
    }

    private Product toEntity(ProductDTO dto) {
        Product p = new Product();
        p.setName(dto.getName());
        p.setDescription(dto.getDescription());
        p.setPrice(dto.getPrice());
        p.setImageUrl(dto.getImageUrl());
        p.setCategory(dto.getCategory());
        p.setStock(dto.getStock() != null ? dto.getStock() : 0);
        return p;
    }
}
