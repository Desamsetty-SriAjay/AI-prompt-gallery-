package com.example.AiPromptGallery.controller;

import com.example.AiPromptGallery.model.Prompt;
import com.example.AiPromptGallery.repository.PromptRepository;
import com.example.AiPromptGallery.service.PromptService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final PromptService service;
    private final PromptRepository repository;

    public AdminController(PromptService service, PromptRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    @PostMapping("/add-prompt")
    public ResponseEntity<Prompt> addPrompt(@RequestParam("prompt") String promptText,
                                            @RequestParam("image") MultipartFile image) throws Exception {
        return ResponseEntity.ok(service.addPrompt(promptText, image));
    }

    @GetMapping("/all-prompts")
    public ResponseEntity<List<Prompt>> getAllPrompts() {
        return ResponseEntity.ok(repository.findAll());
    }

    @DeleteMapping("/delete-prompt/{id}")
    public ResponseEntity<String> deletePromptById(@PathVariable Long id){
        try{
            service.deletePrompt(id);
            return ResponseEntity.ok("prompt deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(404).body("Prompt not found with id: " + id);
        }
    }
}