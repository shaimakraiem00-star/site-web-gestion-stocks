package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.dto.OrderRequest;
import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.repository.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final ProductRepository productRepo;

    public OrderController(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    @PostMapping("/validate")
    public ResponseEntity<?> validateOrder(@RequestBody OrderRequest orderRequest) {
        try {
            for (OrderRequest.OrderItem item : orderRequest.getItems()) {
                Product product = productRepo.findById(item.getProductId())
                        .orElseThrow(() -> new RuntimeException("Produit introuvable: " + item.getProductId()));
                
                // Augmenter le stock avec la quantité commandée
                product.setQuantiteStock(product.getQuantiteStock() + item.getQuantity());
                productRepo.save(product);
            }

            Map<String, String> response = new HashMap<>();
            response.put("message", "Commande validée avec succès. Stock mis à jour.");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}
