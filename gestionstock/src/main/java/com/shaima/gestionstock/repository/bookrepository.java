package com.shaima.gestionstock.repository;

import com.shaima.gestionstock.model.book;   // ← adapte si tu as nommé l'entité Books

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface bookrepository extends JpaRepository<book, Long> {

    // Tu peux ajouter des méthodes personnalisées plus tard, par exemple :
    // List<Book> findByAuthor(String author);
    // Book findByIsbn(String isbn);
}