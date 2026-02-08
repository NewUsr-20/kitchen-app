package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/dishes")
@CrossOrigin(origins = "http://localhost:5173")
public class DishController {

    @Autowired
    private DishRepository repository;

    @GetMapping
    public List<Dish> getAllDishes() {
        return repository.findAll();
    }

    @PostMapping
    public Dish createDish(@RequestBody Dish dish) {
        return repository.save(dish);
    }
    // 3. Delete a dish
    @DeleteMapping("/{id}")
    public void deleteDish(@PathVariable Long id) {
        repository.deleteById(id);
    }
}