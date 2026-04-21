package com.placementportal.service;

import com.placementportal.ai.LocalMockAiService;
import com.placementportal.dto.InterviewQuestionsResponse;
import com.placementportal.dto.RecommendationResponse;
import com.placementportal.dto.StudentProfileRequest;
import com.placementportal.dto.StudentProfileResponse;
import com.placementportal.entity.ExtractedResumeData;
import com.placementportal.entity.Job;
import com.placementportal.entity.StudentProfile;
import com.placementportal.entity.User;
import com.placementportal.exception.ResourceNotFoundException;
import com.placementportal.parser.PdfResumeParser;
import com.placementportal.repository.ExtractedResumeDataRepository;
import com.placementportal.repository.JobRepository;
import com.placementportal.repository.StudentProfileRepository;
import com.placementportal.repository.UserRepository;
import com.placementportal.util.FileStorageUtil;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final ExtractedResumeDataRepository extractedResumeDataRepository;
    private final JobRepository jobRepository;
    private final AtsScoringService atsScoringService;
    private final FileStorageUtil fileStorageUtil;
    private final PdfResumeParser pdfResumeParser;
    private final LocalMockAiService localMockAiService;

    public StudentProfile getCurrentStudent(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        return studentProfileRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found."));
    }

    public StudentProfileResponse getProfile(String email) {
        return toResponse(getCurrentStudent(email));
    }

    @Transactional
    public StudentProfileResponse updateProfile(String email, StudentProfileRequest request) {
        StudentProfile profile = getCurrentStudent(email);
        profile.setCollege(request.getCollege());
        profile.setBranch(request.getBranch());
        profile.setYear(request.getYear());
        profile.setCgpa(request.getCgpa());
        return toResponse(studentProfileRepository.save(profile));
    }

    @Transactional
    public StudentProfileResponse uploadResume(String email, MultipartFile file) {
        StudentProfile profile = getCurrentStudent(email);
        String filePath = fileStorageUtil.storePdf(file);
        String text = pdfResumeParser.extractText(filePath);
        Map<String, String> sections = pdfResumeParser.parseSections(text);

        ExtractedResumeData resumeData = extractedResumeDataRepository.findByStudent(profile)
                .orElse(ExtractedResumeData.builder().student(profile).build());

        resumeData.setSkills(sections.getOrDefault("skills", ""));
        resumeData.setEducation(sections.getOrDefault("education", ""));
        resumeData.setProjects(sections.getOrDefault("projects", ""));
        resumeData.setExperience(sections.getOrDefault("experience", ""));
        resumeData.setCertifications(sections.getOrDefault("certifications", ""));

        profile.setResumeUrl(filePath);
        extractedResumeDataRepository.save(resumeData);
        studentProfileRepository.save(profile);
        return toResponse(profile);
    }

    public com.placementportal.dto.AtsScoreResponse getAtsScore(String email, Long jobId) {
        StudentProfile profile = getCurrentStudent(email);
        com.placementportal.dto.AtsScoreResponse response = atsScoringService.calculateScore(profile, jobId);
        studentProfileRepository.save(profile);
        return response;
    }

    public RecommendationResponse getRecommendations(String email, Long jobId) {
        com.placementportal.dto.AtsScoreResponse atsScore = getAtsScore(email, jobId);
        return RecommendationResponse.builder()
                .jobId(jobId)
                .missingSkills(atsScore.getMissingSkills())
                .recommendedLearningTopics(localMockAiService.recommendLearningTopics(atsScore.getMissingSkills()))
                .summary(localMockAiService.buildRecommendationSummary(
                        atsScore.getJobTitle(), atsScore.getOverallScore(), atsScore.getMissingSkills()))
                .build();
    }

    public InterviewQuestionsResponse getInterviewQuestions(String email, Long jobId) {
        com.placementportal.dto.AtsScoreResponse atsScore = getAtsScore(email, jobId);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        return InterviewQuestionsResponse.builder()
                .jobId(jobId)
                .jobTitle(job.getTitle())
                .questions(localMockAiService.generateInterviewQuestions(
                        job.getTitle(), atsScore.getMatchedSkills(), atsScore.getMissingSkills()))
                .build();
    }

    private StudentProfileResponse toResponse(StudentProfile profile) {
        return StudentProfileResponse.builder()
                .fullName(profile.getUser().getFullName())
                .email(profile.getUser().getEmail())
                .college(profile.getCollege())
                .branch(profile.getBranch())
                .year(profile.getYear())
                .cgpa(profile.getCgpa())
                .resumeUrl(profile.getResumeUrl())
                .atsScore(profile.getAtsScore())
                .build();
    }
}
