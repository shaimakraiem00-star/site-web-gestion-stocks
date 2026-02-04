package com.shaima.gestionstock.repository;

import com.shaima.gestionstock.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {}
