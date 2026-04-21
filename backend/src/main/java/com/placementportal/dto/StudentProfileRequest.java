package com.placementportal.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StudentProfileRequest {

    @NotBlank
    private String college;

    @NotBlank
    private String branch;

    @Min(1)
    @Max(8)
    private Integer year;

    @DecimalMin("0.0")
    @DecimalMax("10.0")
    private Double cgpa;
}
