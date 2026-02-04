package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@CrossOrigin(origins = "http://localhost:4200")
public class AlertController {

    private final ProductRepository productRepo;

    public AlertController(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    // GET /api/alerts/active
    @GetMapping("/active")
    public List<Product> active() {
        return productRepo.findProductsInAlert();
    }
}
