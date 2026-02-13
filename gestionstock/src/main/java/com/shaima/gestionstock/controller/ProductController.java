package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.repository.ProductRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:8080")
public class ProductController {

    private final ProductRepository productRepo;

    public ProductController(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    // POST /api/products - Create new product
    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return productRepo.save(product);
    }

    // GET /api/products
    @GetMapping
    public List<Product> getAll() {
        return productRepo.findAll();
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

    // POST /api/products/{id}/remove-stock - Remove stock (for sales)
    @PostMapping("/{id}/remove-stock")
    public Product removeStock(@PathVariable Long id, @RequestBody StockRequest request) {
        Product product = productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit introuvable: " + id));
        
        if (request.getQuantity() <= 0) {
            throw new RuntimeException("La quantité doit être positive");
        }
        
        if (product.getQuantiteStock() < request.getQuantity()) {
            throw new RuntimeException("Stock insuffisant. Stock actuel: " + product.getQuantiteStock());
        }
        
        product.setQuantiteStock(product.getQuantiteStock() - request.getQuantity());
        return productRepo.save(product);
    }

    // Inner class for stock request
    public static class StockRequest {
        private Integer quantity;

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
    }
}
