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
public class RecommendationResponse {

    private Long jobId;
    private List<String> missingSkills;
    private List<String> recommendedLearningTopics;
    private String summary;
}
