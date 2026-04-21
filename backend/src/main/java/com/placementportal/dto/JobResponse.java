package com.placementportal.dto;

import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class JobResponse {

    private Long id;
    private Long recruiterId;
    private String recruiterName;
    private String companyName;
    private String title;
    private String description;
    private String requiredSkills;
    private Integer minExperience;
    private String location;
    private BigDecimal salary;
}
