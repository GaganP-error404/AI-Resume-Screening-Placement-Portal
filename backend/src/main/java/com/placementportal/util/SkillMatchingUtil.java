package com.placementportal.util;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;

@Component
public class SkillMatchingUtil {

    public MatchResult compareSkills(String requiredSkills, String candidateSkills) {
        Set<String> required = normalize(requiredSkills);
        Set<String> candidate = normalize(candidateSkills);

        List<String> matched = required.stream()
                .filter(candidate::contains)
                .map(this::titleCase)
                .toList();

        List<String> missing = required.stream()
                .filter(skill -> !candidate.contains(skill))
                .map(this::titleCase)
                .toList();

        double score = required.isEmpty() ? 0.0 : (matched.size() * 100.0) / required.size();
        return new MatchResult(matched, missing, round(score));
    }

    private Set<String> normalize(String source) {
        if (source == null || source.isBlank()) {
            return Set.of();
        }
        String normalized = source
                .replace("\n", ",")
                .replace("|", ",")
                .replace(";", ",");
        String[] tokens = normalized.split(",");
        Set<String> result = new LinkedHashSet<>();
        for (String token : tokens) {
            String value = token.trim().toLowerCase(Locale.ENGLISH);
            if (!value.isBlank()) {
                result.add(value);
            }
        }
        return result;
    }

    private String titleCase(String value) {
        List<String> words = new ArrayList<>();
        for (String word : value.split("\\s+")) {
            if (word.isBlank()) {
                continue;
            }
            words.add(Character.toUpperCase(word.charAt(0)) + word.substring(1));
        }
        return words.stream().collect(Collectors.joining(" "));
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }

    public record MatchResult(List<String> matchedSkills, List<String> missingSkills, Double score) {
    }
}
