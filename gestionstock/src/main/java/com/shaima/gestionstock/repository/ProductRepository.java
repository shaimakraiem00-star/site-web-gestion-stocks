package com.shaima.gestionstock.repository;

import com.shaima.gestionstock.model.Product;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // tri rupture = stock asc
    List<Product> findAllByOrderByQuantiteStockAsc();

    // top10 rupture (stock asc)
    @Query("select p from Product p order by p.quantiteStock asc")
    List<Product> findTopRupture(Pageable pageable);
    @Query("select p from Product p where p.quantiteStock <= p.seuilAlerte order by p.quantiteStock asc")
List<Product> findProductsInAlert();

}
