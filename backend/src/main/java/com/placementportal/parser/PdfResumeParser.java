package com.placementportal.parser;

import com.placementportal.exception.BadRequestException;
import java.io.IOException;
import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Component;

@Component
public class PdfResumeParser {

    public String extractText(String filePath) {
        try (PDDocument document = Loader.loadPDF(Path.of(filePath).toFile())) {
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        } catch (IOException ex) {
            throw new BadRequestException("Unable to parse the uploaded PDF resume.");
        }
    }

    public Map<String, String> parseSections(String text) {
        Map<String, String> parsed = new LinkedHashMap<>();
        parsed.put("skills", extractSection(text, "skills", "education|projects|experience|certifications|$"));
        parsed.put("education", extractSection(text, "education", "projects|experience|certifications|$"));
        parsed.put("projects", extractSection(text, "projects", "experience|certifications|education|$"));
        parsed.put("experience", extractSection(text, "experience", "projects|education|certifications|$"));
        parsed.put("certifications", extractSection(text, "certifications", "projects|experience|education|$"));

        if (parsed.values().stream().allMatch(String::isBlank)) {
            parsed.put("skills", inferSkills(text));
            parsed.put("education", inferEducation(text));
            parsed.put("projects", inferProjects(text));
            parsed.put("experience", inferExperience(text));
        }
        return parsed;
    }

    private String extractSection(String text, String start, String end) {
        String regex = "(?is)" + start + "\\s*[:\\n\\r-]+(.*?)\\s*(?=" + end + ")";
        Matcher matcher = Pattern.compile(regex).matcher(text);
        if (matcher.find()) {
            return matcher.group(1).trim().replaceAll("\\s{2,}", " ");
        }
        return "";
    }

    private String inferSkills(String text) {
        Pattern pattern = Pattern.compile("(?i)(java|spring boot|postgresql|react|node|javascript|sql|html|css|python|aws|docker|kafka)");
        Matcher matcher = pattern.matcher(text);
        StringBuilder builder = new StringBuilder();
        while (matcher.find()) {
            if (!builder.isEmpty()) {
                builder.append(", ");
            }
            builder.append(matcher.group(1));
        }
        return builder.toString();
    }

    private String inferEducation(String text) {
        return findFirst(text, "(?is)(b\\.tech|btech|m\\.tech|mtech|b\\.e|bachelor.*?|master.*?)(\\n|$)");
    }

    private String inferProjects(String text) {
        return findFirst(text, "(?is)(project.*?)(\\n\\n|$)");
    }

    private String inferExperience(String text) {
        return findFirst(text, "(?is)(experience.*?)(\\n\\n|$)");
    }

    private String findFirst(String text, String regex) {
        Matcher matcher = Pattern.compile(regex).matcher(text);
        return matcher.find() ? matcher.group(1).trim() : "";
    }
}
