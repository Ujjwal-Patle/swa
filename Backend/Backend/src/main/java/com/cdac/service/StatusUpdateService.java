package com.cdac.service;

import com.cdac.DTO.ApiResponse;
import com.cdac.DTO.StatusUpdateDTO;
import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.ComplaintDao;
import com.cdac.dao.StatusLogDao;
import com.cdac.dao.UserDao;
import com.cdac.entities.Complaint;
import com.cdac.entities.ComplaintStatus;
import com.cdac.entities.StatusLog;
import com.cdac.entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StatusUpdateService {

    @Autowired
    private StatusLogDao statusLogDao;

    @Autowired
    private ComplaintDao complaintDao;

    @Autowired
    private UserDao userDao;

    public ApiResponse addStatusUpdate(StatusUpdateDTO statusUpdateDTO, Long updatedByUserId) {
        try {
            // Validate complaint exists
            Complaint complaint = complaintDao.findById(statusUpdateDTO.getComplaintId())
                    .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));

            // Validate user exists
            User updatedBy = userDao.findById(updatedByUserId)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found"));

            // Validate status
            try {
                ComplaintStatus.valueOf(statusUpdateDTO.getStatus());
            } catch (IllegalArgumentException e) {
                return new ApiResponse( "Invalid status: " + statusUpdateDTO.getStatus());
            }

            // Create status log entry
            StatusLog statusLog = StatusLog.builder()
                    .complaint(complaint)
                    .status(statusUpdateDTO.getStatus())
                    .notes(statusUpdateDTO.getNotes())
                    .updatedBy(updatedByUserId)
                    .updatedAt(LocalDateTime.now())
                    .build();

            statusLogDao.save(statusLog);

            // Update complaint status
            complaint.setStatus(ComplaintStatus.valueOf(statusUpdateDTO.getStatus()));
            complaint.setUpdatedBy(updatedBy);
            complaint.setUpdatedAt(LocalDateTime.now());
            complaintDao.save(complaint);

            return new ApiResponse("Status updated successfully");
        } catch (Exception e) {
            return new ApiResponse("Error updating status: " + e.getMessage());
        }
    }

    public List<StatusLog> getStatusHistoryForComplaint(Long complaintId) {
        // Validate complaint exists
        complaintDao.findById(complaintId)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));

        return statusLogDao.getStatusHistoryForComplaint(complaintId);
    }

    public StatusLog getLatestStatusForComplaint(Long complaintId) {
        // Validate complaint exists
        complaintDao.findById(complaintId)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));

        return statusLogDao.findFirstByComplaintIdOrderByUpdatedAtDesc(complaintId);
    }
} 