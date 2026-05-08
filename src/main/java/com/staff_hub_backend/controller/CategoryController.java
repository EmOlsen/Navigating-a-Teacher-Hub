package com.staff_hub_backend.controller;


import com.staff_hub_backend.entity.Category;
import com.staff_hub_backend.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/v1/category")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping("")
    public List<Category> getALLCategories(){
        return categoryService.getALLCategories();
    }

    @PostMapping
        public Category createCategory(@RequestBody Category category){

            return categoryService.saveCategory(category);

        }
}
