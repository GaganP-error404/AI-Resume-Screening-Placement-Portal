package com.placementportal.controller;

import com.placementportal.dto.ApiMessageResponse;
import com.placementportal.dto.JobResponse;
import com.placementportal.service.JobService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @GetMapping
    public List<JobResponse> getJobs() {
        return jobService.getAllJobs();
    }

    @GetMapping("/{id}")
    public JobResponse getJob(@PathVariable Long id) {
        return jobService.getJobById(id);
    }

    @PostMapping("/{id}/apply")
    public ApiMessageResponse apply(Authentication authentication, @PathVariable("id") Long id) {
        return jobService.applyToJob(authentication.getName(), id);
    }
}
