package com.cdac.DTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeedbackDTO {
    private Long id;
    private Long complaintId;
    private Long reporterId;
    private Long volunteerId;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;
    
    // Additional fields for display
    private String reporterName;
    private String volunteerName;
    private String complaintTitle;
} 