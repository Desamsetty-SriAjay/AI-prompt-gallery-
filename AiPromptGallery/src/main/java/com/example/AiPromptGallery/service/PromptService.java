package com.example.AiPromptGallery.service;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.example.AiPromptGallery.model.Prompt;
import com.example.AiPromptGallery.repository.PromptRepository;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
public class PromptService {

    private final PromptRepository repository;
    private final Cloudinary cloudinary;

    public PromptService(PromptRepository repository, Cloudinary cloudinary) {
        this.repository = repository;
        this.cloudinary = cloudinary;
    }

    public Prompt addPrompt(String promptText, MultipartFile image) throws IOException {
        if (image == null || image.isEmpty()) {
            throw new IllegalArgumentException("Image file is required");
        }

        // Upload image to Cloudinary
        @SuppressWarnings("unchecked")
        Map<String, Object> uploadResult = (Map<String, Object>) cloudinary.uploader().upload(
                image.getBytes(),
                ObjectUtils.emptyMap()
        );

        Object secureUrlObj = uploadResult.get("secure_url");
        if (secureUrlObj == null) {
            throw new IllegalStateException("Cloudinary upload did not return a secure_url");
        }
        String imageUrl = secureUrlObj.toString();

        // Save prompt in DB
        Prompt prompt = new Prompt();
        prompt.setPromptText(promptText);
        prompt.setImageUrl(imageUrl);

        // Save and return the saved entity (fills id and createdAt)
        return repository.save(prompt);
    }

    public void deletePrompt(Long id){
        repository.deleteById(id);
    }

}
