package com.shaima.gestionstock.service;

import com.shaima.gestionstock.model.book;
import com.shaima.gestionstock.repository.bookrepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class bookservice {

    @Autowired
    private bookrepository bookRepository;

    public List<book> getAllBooks() {
        return bookRepository.findAll();
    }

    public book getBookById(Long id) {
        return bookRepository.findById(id).orElse(null);
    }
}