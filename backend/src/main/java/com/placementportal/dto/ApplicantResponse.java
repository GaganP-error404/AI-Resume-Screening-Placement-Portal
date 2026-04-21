package com.placementportal.dto;

import com.placementportal.entity.ApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class ApplicantResponse {

    private Long applicationId;
    private Long studentId;
    private String studentName;
    private String email;
    private String college;
    private String branch;
    private Double cgpa;
    private Double matchingScore;
    private ApplicationStatus status;
}
