package com.cdac.DTO;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComplaintDTO {
    private Long id;
    private String title;
    private String description;
    private String category;
    private String city;
    private String status;
    private String reporterName;
    private String imageUrl;              
    private LocalDateTime createdAt;
}
