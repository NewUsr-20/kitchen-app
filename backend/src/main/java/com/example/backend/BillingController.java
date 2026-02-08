package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "http://localhost:5173")
public class BillingController {

    @Autowired
    private RecipeRepository recipeRepository;

    @Autowired
    private IngredientRepository ingredientRepository;

    @PostMapping
    @Transactional // This ensures if stock is low, nothing gets saved (safety)
    public String generateBill(@RequestBody BillRequest request) {
        
        // Loop through every item in the bill
        for (BillItem item : request.items) {
            // 1. Find the recipe for this dish
            List<Recipe> recipes = recipeRepository.findByDishId(item.dishId);

            // 2. Reduce stock for each ingredient
            for (Recipe recipe : recipes) {
                Ingredient ingredient = recipe.getIngredient();
                
                // Calculate how much to remove (Recipe Qty * Bill Qty)
                double totalRequired = recipe.getRequiredQuantity() * item.quantity;

                // Check if we have enough
                if (ingredient.getQuantity() < totalRequired) {
                    throw new RuntimeException("Not enough stock for: " + ingredient.getName());
                }

                // Update the stock
                ingredient.setQuantity(ingredient.getQuantity() - totalRequired);
                ingredientRepository.save(ingredient);
            }
        }
        return "Success! Stock updated.";
    }

    // --- Helper Classes to receive data ---
    public static class BillRequest {
        public String billName;
        public String date;
        public List<BillItem> items;
    }

    public static class BillItem {
        public Long dishId;
        public int quantity;
    }
}