package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/ingredients")
@CrossOrigin(origins = "http://localhost:5173") // IMPORTANT: This allows React to talk to Java
public class IngredientController {

    @Autowired
    private IngredientRepository repository;

    // 1. Get all ingredients (Load the list)
    @GetMapping
    public List<Ingredient> getAllIngredients() {
        return repository.findAll();
    }

    // 2. Add a new ingredient (Save data)
    @PostMapping
    public Ingredient createIngredient(@RequestBody Ingredient ingredient) {
        return repository.save(ingredient);
    }
    // 3. Delete an ingredient
    @DeleteMapping("/{id}")
    public void deleteIngredient(@PathVariable Long id) {
        repository.deleteById(id);
    }
}