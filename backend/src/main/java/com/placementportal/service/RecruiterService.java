package com.placementportal.service;

import com.placementportal.dto.ApplicantResponse;
import com.placementportal.dto.JobRequest;
import com.placementportal.dto.JobResponse;
import com.placementportal.dto.RankedApplicantResponse;
import com.placementportal.entity.Job;
import com.placementportal.entity.JobApplication;
import com.placementportal.entity.RecruiterProfile;
import com.placementportal.entity.User;
import com.placementportal.exception.ResourceNotFoundException;
import com.placementportal.repository.JobApplicationRepository;
import com.placementportal.repository.JobRepository;
import com.placementportal.repository.RecruiterProfileRepository;
import com.placementportal.repository.UserRepository;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RecruiterService {

    private final UserRepository userRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;

    @Transactional
    public JobResponse createJob(String email, JobRequest request) {
        RecruiterProfile recruiter = getRecruiter(email);
        Job job = jobRepository.save(Job.builder()
                .recruiter(recruiter)
                .title(request.getTitle())
                .description(request.getDescription())
                .requiredSkills(request.getRequiredSkills())
                .minExperience(request.getMinExperience())
                .location(request.getLocation())
                .salary(request.getSalary())
                .build());
        return toJobResponse(job);
    }

    public List<JobResponse> getJobs(String email) {
        RecruiterProfile recruiter = getRecruiter(email);
        return jobRepository.findByRecruiter(recruiter).stream().map(this::toJobResponse).toList();
    }

    public List<ApplicantResponse> getApplicants(String email, Long jobId) {
        Job job = getRecruiterOwnedJob(email, jobId);
        return jobApplicationRepository.findByJob(job).stream().map(this::toApplicantResponse).toList();
    }

    public List<RankedApplicantResponse> getRankedApplicants(String email, Long jobId) {
        Job job = getRecruiterOwnedJob(email, jobId);
        List<JobApplication> applications = jobApplicationRepository.findByJobOrderByMatchingScoreDesc(job);
        List<RankedApplicantResponse> ranked = new ArrayList<>();
        for (int i = 0; i < applications.size(); i++) {
            ranked.add(RankedApplicantResponse.builder()
                    .rank(i + 1)
                    .applicant(toApplicantResponse(applications.get(i)))
                    .build());
        }
        return ranked;
    }

    private RecruiterProfile getRecruiter(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        return recruiterProfileRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));
    }

    private Job getRecruiterOwnedJob(String email, Long jobId) {
        RecruiterProfile recruiter = getRecruiter(email);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        if (!job.getRecruiter().getId().equals(recruiter.getId())) {
            throw new ResourceNotFoundException("Job does not belong to the authenticated recruiter.");
        }
        return job;
    }

    private ApplicantResponse toApplicantResponse(JobApplication application) {
        return ApplicantResponse.builder()
                .applicationId(application.getId())
                .studentId(application.getStudent().getId())
                .studentName(application.getStudent().getUser().getFullName())
                .email(application.getStudent().getUser().getEmail())
                .college(application.getStudent().getCollege())
                .branch(application.getStudent().getBranch())
                .cgpa(application.getStudent().getCgpa())
                .matchingScore(application.getMatchingScore())
                .status(application.getStatus())
                .build();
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
