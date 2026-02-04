package com.shaima.gestionstock.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nom_produit")
    private String nomProduit;

    @Column(name = "description")
    private String description;

    @Column(name = "prix_unitaire")
    private BigDecimal prixUnitaire;

    @Column(name = "quantite_stock")
    private Integer quantiteStock;

    @Column(name = "seuil_alerte")
    private Integer seuilAlerte;

    @Column(name = "unite")
    private String unite;

    public Long getId() { return id; }
    public String getNomProduit() { return nomProduit; }
    public String getDescription() { return description; }
    public BigDecimal getPrixUnitaire() { return prixUnitaire; }
    public Integer getQuantiteStock() { return quantiteStock; }
    public Integer getSeuilAlerte() { return seuilAlerte; }
    public String getUnite() { return unite; }

    public void setId(Long id) { this.id = id; }
    public void setNomProduit(String nomProduit) { this.nomProduit = nomProduit; }
    public void setDescription(String description) { this.description = description; }
    public void setPrixUnitaire(BigDecimal prixUnitaire) { this.prixUnitaire = prixUnitaire; }
    public void setQuantiteStock(Integer quantiteStock) { this.quantiteStock = quantiteStock; }
    public void setSeuilAlerte(Integer seuilAlerte) { this.seuilAlerte = seuilAlerte; }
    public void setUnite(String unite) { this.unite = unite; }
}
