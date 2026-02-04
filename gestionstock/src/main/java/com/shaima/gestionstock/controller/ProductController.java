package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")

public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // ✅ READ ALL
    @GetMapping
    public List<Product> getAllProducts() {
        return service.getAllProducts();
    }

    // ✅ READ ONE
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        Product p = service.getProductById(id);
        if (p == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(p);
    }

    // ✅ CREATE
    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        // (optionnel) sécuriser certains champs si null
        Product saved = service.save(product);
        return ResponseEntity.ok(saved);
    }

    // ✅ UPDATE (complet)
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product updated) {
        Product existing = service.getProductById(id);
        if (existing == null) return ResponseEntity.notFound().build();

        existing.setNomProduit(updated.getNomProduit());
        existing.setDescription(updated.getDescription());
        existing.setPrixUnitaire(updated.getPrixUnitaire());
        existing.setQuantiteStock(updated.getQuantiteStock());
        existing.setSeuilAlerte(updated.getSeuilAlerte());
        existing.setUnite(updated.getUnite());

        Product saved = service.save(existing);
        return ResponseEntity.ok(saved);
    }

    // ✅ UPDATE uniquement le seuil (pratique pour toi)
    @PatchMapping("/{id}/seuil")
    public ResponseEntity<Product> updateSeuil(@PathVariable Long id, @RequestBody SeuilDto body) {
        Product existing = service.getProductById(id);
        if (existing == null) return ResponseEntity.notFound().build();

        existing.setSeuilAlerte(body.seuilAlerte());
        Product saved = service.save(existing);
        return ResponseEntity.ok(saved);
    }

    // ✅ DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        Product existing = service.getProductById(id);
        if (existing == null) return ResponseEntity.notFound().build();

        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // DTO utilisé par PATCH /seuil
    public record SeuilDto(Integer seuilAlerte) {}
}
