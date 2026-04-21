package com.placementportal.util;

import com.placementportal.exception.BadRequestException;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
public class FileStorageUtil {

    @Value("${app.upload.dir}")
    private String uploadDir;

    public String storePdf(MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException("Resume file is required.");
        }
        if (!file.getOriginalFilename().toLowerCase().endsWith(".pdf")) {
            throw new BadRequestException("Only PDF resumes are supported.");
        }

        try {
            Path uploadPath = Path.of(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(uploadPath);
            String originalName = file.getOriginalFilename() == null ? "resume.pdf" : file.getOriginalFilename();
            String fileName = UUID.randomUUID() + "-" + originalName.replaceAll("\\s+", "_");
            Path targetPath = uploadPath.resolve(fileName);

            try (InputStream inputStream = file.getInputStream()) {
                Files.copy(inputStream, targetPath, StandardCopyOption.REPLACE_EXISTING);
            }
            return targetPath.toString();
        } catch (IOException ex) {
            throw new BadRequestException("Unable to store resume file.");
        }
    }
}
