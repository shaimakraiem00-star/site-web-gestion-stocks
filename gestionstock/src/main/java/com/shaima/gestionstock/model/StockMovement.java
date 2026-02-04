package com.shaima.gestionstock.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class StockMovement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String typeMouvement; // "ENTREE" ou "SORTIE"
    private Integer quantite;

    private Instant dateMouvement;

    private String commentaire;

    @ManyToOne
    private Product product;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTypeMouvement() { return typeMouvement; }
    public void setTypeMouvement(String typeMouvement) { this.typeMouvement = typeMouvement; }

    public Integer getQuantite() { return quantite; }
    public void setQuantite(Integer quantite) { this.quantite = quantite; }

    public Instant getDateMouvement() { return dateMouvement; }
    public void setDateMouvement(Instant dateMouvement) { this.dateMouvement = dateMouvement; }

    public String getCommentaire() { return commentaire; }
    public void setCommentaire(String commentaire) { this.commentaire = commentaire; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }
}
