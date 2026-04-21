package com.placementportal.repository;

import com.placementportal.entity.Job;
import com.placementportal.entity.JobApplication;
import com.placementportal.entity.StudentProfile;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByJob(Job job);
    Optional<JobApplication> findByStudentAndJob(StudentProfile student, Job job);
    List<JobApplication> findByJobOrderByMatchingScoreDesc(Job job);
}
