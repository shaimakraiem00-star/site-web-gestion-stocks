package com.shaima.gestionstock.repository;

import com.shaima.gestionstock.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {}
