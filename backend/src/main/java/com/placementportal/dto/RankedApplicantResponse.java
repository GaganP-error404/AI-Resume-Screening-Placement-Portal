package com.placementportal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class RankedApplicantResponse {

    private Integer rank;
    private ApplicantResponse applicant;
}
