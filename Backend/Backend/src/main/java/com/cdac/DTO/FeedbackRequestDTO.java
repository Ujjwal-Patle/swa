package com.cdac.DTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeedbackRequestDTO {
    private Long complaintId;
    private Long volunteerId;
    private Integer rating;
    private String comment;
} 