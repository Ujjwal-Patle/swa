package com.cdac.controller;

import com.cdac.DTO.ApiResponse;
import com.cdac.DTO.StatusUpdateDTO;
import com.cdac.entities.StatusLog;
import com.cdac.service.StatusUpdateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/status")
@CrossOrigin(origins = "*")
public class StatusUpdateController {

    @Autowired
    private StatusUpdateService statusUpdateService;

    @PostMapping
    public ResponseEntity<ApiResponse> addStatusUpdate(@RequestBody StatusUpdateDTO statusUpdateDTO) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Long updatedByUserId = Long.parseLong(authentication.getName());
        
        ApiResponse response = statusUpdateService.addStatusUpdate(statusUpdateDTO, updatedByUserId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/complaint/{id}")
    public ResponseEntity<List<StatusLog>> getStatusHistoryForComplaint(@PathVariable("id") Long complaintId) {
        List<StatusLog> statusHistory = statusUpdateService.getStatusHistoryForComplaint(complaintId);
        return ResponseEntity.ok(statusHistory);
    }

    @GetMapping("/complaint/{id}/latest")
    public ResponseEntity<StatusLog> getLatestStatusForComplaint(@PathVariable("id") Long complaintId) {
        StatusLog latestStatus = statusUpdateService.getLatestStatusForComplaint(complaintId);
        return ResponseEntity.ok(latestStatus);
    }
} 