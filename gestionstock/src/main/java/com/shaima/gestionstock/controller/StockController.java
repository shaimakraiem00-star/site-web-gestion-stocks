package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.dto.StockEntryRequest;
import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.model.StockMovement;
import com.shaima.gestionstock.repository.ProductRepository;
import com.shaima.gestionstock.repository.StockMovementRepository;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "http://localhost:8080")
public class StockController {

    private final ProductRepository productRepo;
    private final StockMovementRepository movementRepo;

    public StockController(ProductRepository productRepo, StockMovementRepository movementRepo) {
        this.productRepo = productRepo;
        this.movementRepo = movementRepo;
    }

    @PostMapping("/entry")
    public Product entry(@RequestBody StockEntryRequest req) {

        if (req.productId == null || req.quantite == null || req.quantite <= 0) {
            throw new RuntimeException("productId et quantite (>0) requis");
        }

        Product p = productRepo.findById(req.productId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable"));

        // 1) update stock
        p.setQuantiteStock(p.getQuantiteStock() + req.quantite);
        productRepo.save(p);

        // 2) save movement
        StockMovement m = new StockMovement();
        m.setProduct(p);
        m.setTypeMouvement("ENTREE");
        m.setQuantite(req.quantite);
        m.setDateMouvement(Instant.now());
        m.setCommentaire(req.commentaire);
        movementRepo.save(m);

        return p;
    }
}
