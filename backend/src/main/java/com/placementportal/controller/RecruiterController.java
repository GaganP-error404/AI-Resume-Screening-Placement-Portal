package com.placementportal.controller;

import com.placementportal.dto.ApplicantResponse;
import com.placementportal.dto.JobRequest;
import com.placementportal.dto.JobResponse;
import com.placementportal.dto.RankedApplicantResponse;
import com.placementportal.service.RecruiterService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recruiter")
@RequiredArgsConstructor
public class RecruiterController {

    private final RecruiterService recruiterService;

    @PostMapping("/jobs")
    @ResponseStatus(HttpStatus.CREATED)
    public JobResponse createJob(Authentication authentication, @Valid @RequestBody JobRequest request) {
        return recruiterService.createJob(authentication.getName(), request);
    }

    @GetMapping("/jobs")
    public List<JobResponse> getJobs(Authentication authentication) {
        return recruiterService.getJobs(authentication.getName());
    }

    @GetMapping("/job/{jobId}/applicants")
    public List<ApplicantResponse> getApplicants(Authentication authentication, @PathVariable Long jobId) {
        return recruiterService.getApplicants(authentication.getName(), jobId);
    }

    @GetMapping("/job/{jobId}/ranked")
    public List<RankedApplicantResponse> getRankedApplicants(Authentication authentication, @PathVariable Long jobId) {
        return recruiterService.getRankedApplicants(authentication.getName(), jobId);
    }
}
