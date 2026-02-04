package com.shaima.gestionstock.repository;

import com.shaima.gestionstock.model.StockMovement;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {}
