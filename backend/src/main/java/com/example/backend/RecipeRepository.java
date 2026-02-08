package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, Long> {
    // This allows us to easily find the recipe for a specific dish
    List<Recipe> findByDishId(Long dishId);
}