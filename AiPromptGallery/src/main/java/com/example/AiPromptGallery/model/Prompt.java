package com.example.AiPromptGallery.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Prompt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageUrl;
    @Lob
    private String promptText;

    @Column(nullable = false, updatable = false, insertable = false, columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private String CreatedAt;
}
