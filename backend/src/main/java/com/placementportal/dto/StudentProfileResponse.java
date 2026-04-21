package com.placementportal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class StudentProfileResponse {

    private String fullName;
    private String email;
    private String college;
    private String branch;
    private Integer year;
    private Double cgpa;
    private String resumeUrl;
    private Double atsScore;
}
