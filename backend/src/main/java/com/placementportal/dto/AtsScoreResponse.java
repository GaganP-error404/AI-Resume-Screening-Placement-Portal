package com.placementportal.dto;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class AtsScoreResponse {

    private Long jobId;
    private String jobTitle;
    private List<String> matchedSkills;
    private List<String> missingSkills;
    private Double skillScore;
    private Double experienceScore;
    private Double educationScore;
    private Double projectScore;
    private Double overallScore;
}
