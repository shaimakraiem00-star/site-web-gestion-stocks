package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.repository.ProductRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductController {

    private final ProductRepository productRepo;

    public ProductController(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    // GET /api/products/rupture
    @GetMapping("/rupture")
    public List<Product> rupture() {
        return productRepo.findAllByOrderByQuantiteStockAsc();
    }

    // GET /api/products/rupture/top10
    @GetMapping("/rupture/top10")
    public List<Product> top10Rupture() {
        return productRepo.findTopRupture(PageRequest.of(0, 10));
    }

    // GET /api/products/{id}
    @GetMapping("/{id}")
    public Product getOne(@PathVariable Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit introuvable: " + id));
    }
}
