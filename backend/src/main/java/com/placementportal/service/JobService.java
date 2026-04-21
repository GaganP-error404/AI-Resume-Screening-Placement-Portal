package com.placementportal.service;

import com.placementportal.dto.ApiMessageResponse;
import com.placementportal.dto.JobResponse;
import com.placementportal.entity.ApplicationStatus;
import com.placementportal.entity.Job;
import com.placementportal.entity.JobApplication;
import com.placementportal.entity.StudentProfile;
import com.placementportal.exception.BadRequestException;
import com.placementportal.exception.ResourceNotFoundException;
import com.placementportal.repository.JobApplicationRepository;
import com.placementportal.repository.JobRepository;
import com.placementportal.repository.StudentProfileRepository;
import com.placementportal.repository.UserRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final AtsScoringService atsScoringService;

    public List<JobResponse> getAllJobs() {
        return jobRepository.findAll().stream().map(this::toJobResponse).toList();
    }

    public JobResponse getJobById(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        return toJobResponse(job);
    }

    @Transactional
    public ApiMessageResponse applyToJob(String email, Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        StudentProfile student = studentProfileRepository.findByUser(userRepository.findByEmail(email)
                        .orElseThrow(() -> new ResourceNotFoundException("User not found.")))
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found."));

        if (jobApplicationRepository.findByStudentAndJob(student, job).isPresent()) {
            throw new BadRequestException("You have already applied for this job.");
        }

        double matchingScore = atsScoringService.calculateScore(student, jobId).getOverallScore();
        jobApplicationRepository.save(JobApplication.builder()
                .student(student)
                .job(job)
                .status(ApplicationStatus.APPLIED)
                .matchingScore(matchingScore)
                .build());
        studentProfileRepository.save(student);
        return new ApiMessageResponse("Application submitted successfully.");
    }

    private JobResponse toJobResponse(Job job) {
        return JobResponse.builder()
                .id(job.getId())
                .recruiterId(job.getRecruiter().getId())
                .recruiterName(job.getRecruiter().getUser().getFullName())
                .companyName(job.getRecruiter().getCompanyName())
                .title(job.getTitle())
                .description(job.getDescription())
                .requiredSkills(job.getRequiredSkills())
                .minExperience(job.getMinExperience())
                .location(job.getLocation())
                .salary(job.getSalary())
                .build();
    }
}
