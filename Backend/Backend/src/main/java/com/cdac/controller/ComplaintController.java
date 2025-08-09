package com.cdac.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.DTO.ComplaintDTO;
import com.cdac.DTO.ComplaintRequestDTO;
import com.cdac.DTO.ComplaintStatusUpdateDTO;
import com.cdac.entities.Complaint;
import com.cdac.service.ComplaintService;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/complaint")
@AllArgsConstructor
public class ComplaintController {
	
	
	private final ComplaintService complaintService;
	
//creating a complaint
	@PostMapping
	@PreAuthorize("hasRole('ROLE_REPORTER')")
   public ResponseEntity<Complaint> createComplaint(@RequestBody ComplaintRequestDTO complaintDTO) {
		
		Complaint createdComplaint = complaintService.createComplaint(complaintDTO);
        
        return new ResponseEntity<>(createdComplaint, HttpStatus.CREATED);
    }
	 
	 //to get all complaint
	 @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_SUPERVISOR')")
	 @GetMapping
	 public ResponseEntity<?> getAllComplaints() {
	     List<ComplaintDTO> complaints = complaintService.getAllComplaints();
	     return ResponseEntity.ok(complaints);
	 }
	 
	 //complaint assign by reporter
	 @GetMapping("/{reporterId}")
	 public ResponseEntity<?> getComplaintsByReporter(@PathVariable Long reporterId) {
	     List<Complaint> complaints = complaintService.getComplaintsByReporterId(reporterId);
	     return ResponseEntity.ok(complaints);
	 }
	
	
	//for updatting status on complaint only manager ans supervisor can do
	@PreAuthorize("hasAnyRole('ROLE_SUPERVISOR', 'ROLE_MANAGER')")
	@PutMapping("/status/{complaintId}")
	public ResponseEntity<?> updateComplaintStatus(
	        @PathVariable Long complaintId,
	        @RequestBody ComplaintStatusUpdateDTO statusDTO
	) {
	    try {
	        Complaint updatedComplaint = complaintService.updateStatus(complaintId, statusDTO.getStatus());
	        return ResponseEntity.ok(updatedComplaint);
	    } catch (Exception e) {
	        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Status update failed: " + e.getMessage());
	    }
	}

	 //for deleteing the complaint
	@PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_SUPERVISOR')") // restrict if needed
	 @DeleteMapping("/{complaintId}")
	 public ResponseEntity<?> deleteComplaint(@PathVariable Long complaintId) {
	     try {
	         complaintService.deleteComplaintById(complaintId);
	         return ResponseEntity.ok("Complaint deleted successfully.");
	     } catch (Exception e) {
	         return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Error: " + e.getMessage());
	     }
	 }
	
	
    // Fetch complaints assigned to a particular volunteer
    @GetMapping("/assigned/{userId}")
    public List<Complaint> getComplaintsAssignedToVolunteer(@PathVariable Long userId) {
        // This should fetch complaints assigned to the given volunteer (userId)
        return complaintService.getComplaintsByAssignedTo(userId);
    }
	
	
	
}
