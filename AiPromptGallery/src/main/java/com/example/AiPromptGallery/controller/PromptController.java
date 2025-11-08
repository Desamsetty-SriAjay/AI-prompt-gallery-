package com.example.AiPromptGallery.controller;

import com.example.AiPromptGallery.model.Prompt;
import com.example.AiPromptGallery.repository.PromptRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/prompts")
public class PromptController {

    private final PromptRepository repository;

    public PromptController(PromptRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/all")
    public ResponseEntity<List<Prompt>> getAllPrompts() {
        return ResponseEntity.ok(repository.findAll());
    }
}