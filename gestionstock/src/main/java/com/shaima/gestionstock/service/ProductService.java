package com.shaima.gestionstock.service;

import com.shaima.gestionstock.model.Product;
import com.shaima.gestionstock.repository.ProductRepository;
import org.springframework.stereotype.Service;


import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    public Product getProductById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Product save(Product product) {
        return repo.save(product);
    }
    public void deleteById(Long id) {
    repo.deleteById(id);}

}
