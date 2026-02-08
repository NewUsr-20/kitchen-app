package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:5173")
public class RecipeController {

    @Autowired
    private RecipeRepository repository;

    @Autowired
    private DishRepository dishRepository;

    @Autowired
    private IngredientRepository ingredientRepository;

    // 1. Get all recipe connections
    @GetMapping
    public List<Recipe> getAllRecipes() {
        return repository.findAll();
    }

    // 2. Add an ingredient to a dish
    // We send IDs (dishId: 1, ingredientId: 5, qty: 0.5)
    @PostMapping
    public Recipe addIngredientToDish(@RequestBody RecipeRequest request) {
        Recipe recipe = new Recipe();
        
        // Find the actual Dish and Ingredient from the database based on the ID sent
        Dish dish = dishRepository.findById(request.dishId).orElseThrow();
        Ingredient ingredient = ingredientRepository.findById(request.ingredientId).orElseThrow();

        recipe.setDish(dish);
        recipe.setIngredient(ingredient);
        recipe.setRequiredQuantity(request.requiredQuantity);

        return repository.save(recipe);
    }

    // Helper class to receive data from Frontend
    // We put it here for simplicity
    public static class RecipeRequest {
        public Long dishId;
        public Long ingredientId;
        public double requiredQuantity;
    }
}