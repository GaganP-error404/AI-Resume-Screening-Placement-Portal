package com.placementportal.service;

import com.placementportal.dto.AtsScoreResponse;
import com.placementportal.entity.ExtractedResumeData;
import com.placementportal.entity.Job;
import com.placementportal.entity.StudentProfile;
import com.placementportal.exception.ResourceNotFoundException;
import com.placementportal.repository.ExtractedResumeDataRepository;
import com.placementportal.repository.JobRepository;
import com.placementportal.util.SkillMatchingUtil;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AtsScoringService {

    private final JobRepository jobRepository;
    private final ExtractedResumeDataRepository extractedResumeDataRepository;
    private final SkillMatchingUtil skillMatchingUtil;

    public AtsScoreResponse calculateScore(StudentProfile student, Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));

        ExtractedResumeData resumeData = extractedResumeDataRepository.findByStudent(student)
                .orElse(ExtractedResumeData.builder()
                        .student(student)
                        .skills(student.getBranch())
                        .education(student.getCollege() + ", " + student.getBranch())
                        .projects("")
                        .experience("")
                        .certifications("")
                        .build());

        SkillMatchingUtil.MatchResult skillMatch = skillMatchingUtil.compareSkills(job.getRequiredSkills(), resumeData.getSkills());
        double experienceScore = calculateExperienceScore(job.getMinExperience(), resumeData.getExperience());
        double educationScore = calculateEducationScore(student, resumeData.getEducation());
        double projectScore = calculateProjectScore(job.getDescription(), resumeData.getProjects());
        double overallScore = round((skillMatch.score() * 0.6)
                + (experienceScore * 0.2)
                + (educationScore * 0.1)
                + (projectScore * 0.1));

        student.setAtsScore(overallScore);

        return AtsScoreResponse.builder()
                .jobId(job.getId())
                .jobTitle(job.getTitle())
                .matchedSkills(skillMatch.matchedSkills())
                .missingSkills(skillMatch.missingSkills())
                .skillScore(skillMatch.score())
                .experienceScore(experienceScore)
                .educationScore(educationScore)
                .projectScore(projectScore)
                .overallScore(overallScore)
                .build();
    }

    private double calculateExperienceScore(Integer minExperience, String experienceText) {
        if (minExperience == null || minExperience == 0) {
            return 100.0;
        }
        String lower = experienceText == null ? "" : experienceText.toLowerCase();
        for (int years = minExperience; years >= 0; years--) {
            if (lower.contains(years + " year")) {
                return 100.0;
            }
        }
        return lower.isBlank() ? 35.0 : 60.0;
    }

    private double calculateEducationScore(StudentProfile student, String educationText) {
        double score = 40.0;
        if (student.getCgpa() != null) {
            score += Math.min(student.getCgpa() * 5, 40.0);
        }
        String lower = educationText == null ? "" : educationText.toLowerCase();
        if (lower.contains("b.tech") || lower.contains("btech") || lower.contains("computer")) {
            score += 20.0;
        }
        return Math.min(round(score), 100.0);
    }

    private double calculateProjectScore(String jobDescription, String projects) {
        if (projects == null || projects.isBlank()) {
            return 35.0;
        }
        List<String> keywords = List.of("api", "cloud", "react", "java", "spring", "postgresql", "microservice", "dashboard");
        String source = (jobDescription + " " + projects).toLowerCase();
        long matches = keywords.stream().filter(source::contains).count();
        return Math.min(100.0, 40.0 + (matches * 10.0));
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
