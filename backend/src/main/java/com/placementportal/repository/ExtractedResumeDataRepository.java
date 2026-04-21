package com.placementportal.repository;

import com.placementportal.entity.ExtractedResumeData;
import com.placementportal.entity.StudentProfile;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExtractedResumeDataRepository extends JpaRepository<ExtractedResumeData, Long> {
    Optional<ExtractedResumeData> findByStudent(StudentProfile student);
}
