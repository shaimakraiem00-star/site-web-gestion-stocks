package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.model.Supplier;
import com.shaima.gestionstock.repository.SupplierRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/suppliers")
@CrossOrigin(origins = "http://localhost:4200")
public class SupplierController {

    private final SupplierRepository supplierRepo;

    public SupplierController(SupplierRepository supplierRepo) {
        this.supplierRepo = supplierRepo;
    }

    // GET /api/suppliers/{id}
    @GetMapping("/{id}")
    public Supplier getOne(@PathVariable Long id) {
        return supplierRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Fournisseur introuvable: " + id));
    }
}
