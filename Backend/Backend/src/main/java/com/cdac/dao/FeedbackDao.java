package com.cdac.dao;

import com.cdac.entities.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackDao extends JpaRepository<Feedback, Long> {
    
    List<Feedback> findByComplaintId(Long complaintId);
    
    List<Feedback> findByVolunteerId(Long volunteerId);
    
    List<Feedback> findByReporterId(Long reporterId);
    
    @Query("SELECT AVG(f.rating) FROM Feedback f WHERE f.volunteer.id = :volunteerId")
    Double getAverageRatingByVolunteer(@Param("volunteerId") Long volunteerId);
    
    @Query("SELECT COUNT(f) FROM Feedback f WHERE f.volunteer.id = :volunteerId")
    Long getFeedbackCountByVolunteer(@Param("volunteerId") Long volunteerId);
} 