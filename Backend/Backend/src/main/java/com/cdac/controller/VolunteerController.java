package com.cdac.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.DTO.ComplaintDTO;
import com.cdac.DTO.VolunteerDTO;
import com.cdac.service.ComplaintService;
import com.cdac.service.UserService;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/volunteers")
@AllArgsConstructor
public class VolunteerController {
	
	
	private final UserService userService;
	private final ComplaintService complaintService;
	
	
	@PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_SUPERVISOR')")
	@GetMapping
	public ResponseEntity<?> getAllVolunteers() {
	    List<VolunteerDTO> volunteers = userService.getAllVolunteers();
	    return ResponseEntity.ok(volunteers);
	}
	
	

}
