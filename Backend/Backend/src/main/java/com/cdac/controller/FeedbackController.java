package com.cdac.controller;

import com.cdac.DTO.ApiResponse;
import com.cdac.DTO.FeedbackDTO;
import com.cdac.DTO.FeedbackRequestDTO;
import com.cdac.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {

    @Autowired
    private FeedbackService feedbackService;

    @PostMapping("/create")
    public ResponseEntity<ApiResponse> createFeedback(@RequestBody FeedbackRequestDTO requestDTO) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Long reporterId = Long.parseLong(authentication.getName());
        
        ApiResponse response = feedbackService.createFeedback(requestDTO, reporterId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/complaint/{complaintId}")
    public ResponseEntity<List<FeedbackDTO>> getFeedbackByComplaint(@PathVariable Long complaintId) {
        List<FeedbackDTO> feedbacks = feedbackService.getFeedbackByComplaint(complaintId);
        return ResponseEntity.ok(feedbacks);
    }

    @GetMapping("/volunteer/{volunteerId}")
    public ResponseEntity<List<FeedbackDTO>> getFeedbackByVolunteer(@PathVariable Long volunteerId) {
        List<FeedbackDTO> feedbacks = feedbackService.getFeedbackByVolunteer(volunteerId);
        return ResponseEntity.ok(feedbacks);
    }

    @GetMapping("/volunteer/{volunteerId}/average-rating")
    public ResponseEntity<Double> getAverageRatingByVolunteer(@PathVariable Long volunteerId) {
        Double averageRating = feedbackService.getAverageRatingByVolunteer(volunteerId);
        return ResponseEntity.ok(averageRating != null ? averageRating : 0.0);
    }

    @GetMapping("/volunteer/{volunteerId}/count")
    public ResponseEntity<Long> getFeedbackCountByVolunteer(@PathVariable Long volunteerId) {
        Long count = feedbackService.getFeedbackCountByVolunteer(volunteerId);
        return ResponseEntity.ok(count != null ? count : 0L);
    }
} 