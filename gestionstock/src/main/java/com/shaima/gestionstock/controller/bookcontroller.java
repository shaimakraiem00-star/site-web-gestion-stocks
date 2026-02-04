package com.shaima.gestionstock.controller;

import com.shaima.gestionstock.model.book;
import com.shaima.gestionstock.service.bookservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/book")
public class bookcontroller {

    @Autowired
    private bookservice booksService;

    @GetMapping
    public List<book> getAllBooks() {
        return booksService.getAllBooks();
    }

    @GetMapping("/{id}")
    public book getBookById(@PathVariable Long id) {
        return booksService.getBookById(id);
    }
}