package com.cdac.controller;

import com.cdac.DTO.ComplaintTrackingDTO;
import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.ComplaintDao;
import com.cdac.dao.StatusLogDao;
import com.cdac.entities.Complaint;
import com.cdac.entities.StatusLog;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/tokens")
@CrossOrigin(origins = "*")
public class TrackingTokenController {

    @Autowired
    private ComplaintDao complaintDao;

    @Autowired
    private StatusLogDao statusLogDao;

    @GetMapping("/{token}")
    public ResponseEntity<ComplaintTrackingDTO> trackComplaintByToken(@PathVariable String token) {
        // Find complaint by token
        Complaint complaint = complaintDao.findByToken(token)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with token: " + token));

        // Get status history for the complaint
        List<StatusLog> statusLogs = statusLogDao.getStatusHistoryForComplaint(complaint.getId());

        // Convert status logs to DTOs
        List<ComplaintTrackingDTO.StatusLogDTO> statusHistory = statusLogs.stream()
                .map(this::convertToStatusLogDTO)
                .collect(Collectors.toList());

        // Build tracking DTO
        ComplaintTrackingDTO trackingDTO = ComplaintTrackingDTO.builder()
                .id(complaint.getId())
                .title(complaint.getTitle())
                .description(complaint.getDescription())
                .category(complaint.getCategory())
                .city(complaint.getCity())
                .region(complaint.getRegion())
                .status(complaint.getStatus().toString())
                .imageUrl(complaint.getImageUrl())
                .createdAt(complaint.getCreatedAt())
                .updatedAt(complaint.getUpdatedAt())
                .statusHistory(statusHistory)
                .build();

        return ResponseEntity.ok(trackingDTO);
    }

    private ComplaintTrackingDTO.StatusLogDTO convertToStatusLogDTO(StatusLog statusLog) {
        return ComplaintTrackingDTO.StatusLogDTO.builder()
                .status(statusLog.getStatus())
                .notes(statusLog.getNotes())
                .updatedAt(statusLog.getUpdatedAt())
                .build();
    }
} 