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
public class InterviewQuestionsResponse {

    private Long jobId;
    private String jobTitle;
    private List<String> questions;
}
