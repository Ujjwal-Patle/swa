package com.cdac.service;

import com.cdac.DTO.ApiResponse;
import com.cdac.DTO.FeedbackDTO;
import com.cdac.DTO.FeedbackRequestDTO;
import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.ComplaintDao;
import com.cdac.dao.FeedbackDao;
import com.cdac.dao.UserDao;
import com.cdac.entities.Complaint;
import com.cdac.entities.Feedback;
import com.cdac.entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackDao feedbackDao;

    @Autowired
    private ComplaintDao complaintDao;

    @Autowired
    private UserDao userDao;

    public ApiResponse createFeedback(FeedbackRequestDTO requestDTO, Long reporterId) {
        try {
            // Validate complaint exists
            Complaint complaint = complaintDao.findById(requestDTO.getComplaintId())
                    .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));

            // Validate volunteer exists
            User volunteer = userDao.findById(requestDTO.getVolunteerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Volunteer not found"));

            // Validate reporter exists
            User reporter = userDao.findById(reporterId)
                    .orElseThrow(() -> new ResourceNotFoundException("Reporter not found"));

            // Validate rating
            if (requestDTO.getRating() < 1 || requestDTO.getRating() > 5) {
                return new ApiResponse( "Rating must be between 1 and 5");
            }

            // Check if feedback already exists for this complaint and volunteer
            List<Feedback> existingFeedback = feedbackDao.findByComplaintId(requestDTO.getComplaintId());
            boolean alreadyRated = existingFeedback.stream()
                    .anyMatch(f -> f.getVolunteer().getId().equals(requestDTO.getVolunteerId()));

            if (alreadyRated) {
                return new ApiResponse( "Feedback already exists for this complaint and volunteer");
            }

            Feedback feedback = Feedback.builder()
                    .complaint(complaint)
                    .reporter(reporter)
                    .volunteer(volunteer)
                    .rating(requestDTO.getRating())
                    .comment(requestDTO.getComment())
                    .createdAt(LocalDateTime.now())
                    .build();

            feedbackDao.save(feedback);

            return new ApiResponse( "Feedback submitted successfully");
        } catch (Exception e) {
            return new ApiResponse( "Error creating feedback: " + e.getMessage());
        }
    }

    public List<FeedbackDTO> getFeedbackByComplaint(Long complaintId) {
        List<Feedback> feedbacks = feedbackDao.findByComplaintId(complaintId);
        return feedbacks.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<FeedbackDTO> getFeedbackByVolunteer(Long volunteerId) {
        List<Feedback> feedbacks = feedbackDao.findByVolunteerId(volunteerId);
        return feedbacks.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public Double getAverageRatingByVolunteer(Long volunteerId) {
        return feedbackDao.getAverageRatingByVolunteer(volunteerId);
    }

    public Long getFeedbackCountByVolunteer(Long volunteerId) {
        return feedbackDao.getFeedbackCountByVolunteer(volunteerId);
    }

    private FeedbackDTO convertToDTO(Feedback feedback) {
        return FeedbackDTO.builder()
                .id(feedback.getId())
                .complaintId(feedback.getComplaint().getId())
                .reporterId(feedback.getReporter().getId())
                .volunteerId(feedback.getVolunteer().getId())
                .rating(feedback.getRating())
                .comment(feedback.getComment())
                .createdAt(feedback.getCreatedAt())
                .reporterName(feedback.getReporter().getName())
                .volunteerName(feedback.getVolunteer().getName())
                .complaintTitle(feedback.getComplaint().getTitle())
                .build();
    }
} 