package com.cdac.DTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComplaintTrackingDTO {
    private Long id;
    private String title;
    private String description;
    private String category;
    private String city;
    private String region;
    private String status;
    private String imageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<StatusLogDTO> statusHistory;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class StatusLogDTO {
        private String status;
        private String notes;
        private LocalDateTime updatedAt;
    }
} 