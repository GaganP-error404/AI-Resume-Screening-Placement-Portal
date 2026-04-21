package com.placementportal.controller;

import com.placementportal.dto.AtsScoreResponse;
import com.placementportal.dto.InterviewQuestionsResponse;
import com.placementportal.dto.RecommendationResponse;
import com.placementportal.dto.StudentProfileRequest;
import com.placementportal.dto.StudentProfileResponse;
import com.placementportal.service.StudentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    @GetMapping("/profile")
    public StudentProfileResponse getProfile(Authentication authentication) {
        return studentService.getProfile(authentication.getName());
    }

    @PutMapping("/profile")
    public StudentProfileResponse updateProfile(Authentication authentication,
                                                @Valid @org.springframework.web.bind.annotation.RequestBody
                                                StudentProfileRequest request) {
        return studentService.updateProfile(authentication.getName(), request);
    }

    @PostMapping("/upload-resume")
    public StudentProfileResponse uploadResume(Authentication authentication,
                                               @RequestPart("file") MultipartFile file) {
        return studentService.uploadResume(authentication.getName(), file);
    }

    @GetMapping("/ats-score/{jobId}")
    public AtsScoreResponse getAtsScore(Authentication authentication, @PathVariable Long jobId) {
        return studentService.getAtsScore(authentication.getName(), jobId);
    }

    @GetMapping("/recommendations/{jobId}")
    public RecommendationResponse getRecommendations(Authentication authentication, @PathVariable Long jobId) {
        return studentService.getRecommendations(authentication.getName(), jobId);
    }

    @GetMapping("/interview-questions/{jobId}")
    public InterviewQuestionsResponse getInterviewQuestions(Authentication authentication, @PathVariable Long jobId) {
        return studentService.getInterviewQuestions(authentication.getName(), jobId);
    }
}
