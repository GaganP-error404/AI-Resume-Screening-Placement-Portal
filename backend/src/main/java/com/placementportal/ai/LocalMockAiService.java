package com.placementportal.ai;

import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class LocalMockAiService {

    public List<String> recommendLearningTopics(List<String> missingSkills) {
        List<String> topics = new ArrayList<>();
        for (String skill : missingSkills) {
            topics.add("Hands-on learning path for " + skill);
            topics.add(skill + " interview coding exercises");
        }
        if (topics.isEmpty()) {
            topics.add("Advanced system design for campus placements");
            topics.add("Leadership stories for behavioral interviews");
        }
        return topics.stream().distinct().limit(6).toList();
    }

    public List<String> generateInterviewQuestions(String jobTitle, List<String> matchedSkills, List<String> missingSkills) {
        List<String> questions = new ArrayList<>();
        questions.add("Walk through a recent project where you applied skills needed for the " + jobTitle + " role.");
        matchedSkills.stream()
                .limit(3)
                .forEach(skill -> questions.add("How have you used " + skill + " in a production or academic setting?"));
        missingSkills.stream()
                .limit(2)
                .forEach(skill -> questions.add("If hired tomorrow, how would you ramp up quickly on " + skill + "?"));
        questions.add("Describe how you would balance delivery speed with code quality in a placement-driven environment.");
        return questions.stream().distinct().limit(7).toList();
    }

    public String buildRecommendationSummary(String jobTitle, double score, List<String> missingSkills) {
        if (missingSkills.isEmpty()) {
            return "Your profile is already well aligned for the " + jobTitle
                    + " role. Focus on polishing project storytelling and mock interviews.";
        }
        return "Your current ATS score is " + score
                + "%. Strengthening " + String.join(", ", missingSkills)
                + " will materially improve your fit for the " + jobTitle + " role.";
    }
}
