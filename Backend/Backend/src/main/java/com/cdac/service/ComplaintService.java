package com.cdac.service;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.cdac.DTO.ComplaintDTO;
import com.cdac.DTO.ComplaintRequestDTO;
import com.cdac.dao.ComplaintDao;
import com.cdac.dao.UserDao;
import com.cdac.entities.Complaint;
import com.cdac.entities.ComplaintStatus;
import com.cdac.entities.User;



@Service
public class ComplaintService {
	
	   
	 @Value("${upload.dir:uploads/}")
	    private String uploadDir;
	
	    @Autowired
	    private ComplaintDao complaintDao ;
	    @Autowired
	    private UserDao userDao;
	    @Autowired
	    private ModelMapper modelMapper;
	    
	   
        //create complaint
	    public Complaint createComplaint(ComplaintRequestDTO complaintDTO) {
	        // Ensure user exists
	        User user = userDao.findById(complaintDTO.getReporterId())
	                .orElseThrow(() -> new RuntimeException("Reporter not found with id " + complaintDTO.getReporterId()));
	        
	        Complaint complaint = modelMapper.map(complaintDTO, Complaint.class);
	       
	        complaint.setImageUrl(complaintDTO.getImageUrl()); 
	        complaint.setReporter(user);
	        complaint.setCreatedAt(LocalDateTime.now());
	        complaint.setUpdatedAt(LocalDateTime.now());
	        complaint.setToken(UUID.randomUUID().toString());
	        
	        return complaintDao.save(complaint);
	    }
	    
	    private String saveBase64Image(String base64Image) {
	        try {
	            if (base64Image.contains(",")) {
	                base64Image = base64Image.split(",")[1]; // remove header
	            }

	            byte[] imageBytes = Base64.getDecoder().decode(base64Image);
	            String fileName = UUID.randomUUID() + ".png";

	            File dir = new File(uploadDir);
	            if (!dir.exists()) dir.mkdirs();

	            File file = new File(uploadDir + fileName);
	            try (FileOutputStream fos = new FileOutputStream(file)) {
	                fos.write(imageBytes);
	            }

	            return "http://localhost:8080/uploads/" + fileName;

	        } catch (IOException e) {
	            e.printStackTrace();
	            return null;
	        }
	    }
	

	    
	    //to get all complaint
	    public List<ComplaintDTO> getAllComplaints() {
	        return complaintDao.findAll() .stream()
	                .map(complaint -> modelMapper.map(complaint, ComplaintDTO.class))
	                .collect(Collectors.toList());
	    }
	    
	    //to get complaint by reporter id 
	    public List<Complaint> getComplaintsByReporterId(Long reporterId) {
	        return complaintDao.findByReporterId(reporterId);
	    }
	    
	    //to assign complaint to supervisor
	    public Complaint assignComplaint(Long complaintId, Long assignedToUserId) {
	        Complaint complaint = complaintDao.findById(complaintId)
	                .orElseThrow(() -> new RuntimeException("Complaint not found"));

	        User assignedUser = userDao.findById(assignedToUserId)
	                .orElseThrow(() -> new RuntimeException("Assigned user not found"));

	        complaint.setAssignedTo(assignedUser);;
	        complaint.setUpdatedAt(LocalDateTime.now());

	        return complaintDao.save(complaint);
	    }
	    
	    public List<Complaint> getComplaintsByAssignedTo(Long userId) {
	        List<Complaint> complaints = complaintDao.findByAssignedToId(userId);
	        return complaints.stream()
	                .map(complaint -> modelMapper.map(complaint, Complaint.class))
	                .collect(Collectors.toList());
	    }
	    
	    //delete complaint
	    public void deleteComplaintById(Long id) {
	        Complaint complaint = complaintDao.findById(id)
	                .orElseThrow(() -> new RuntimeException("Complaint not found with ID: " + id));

	        complaintDao.delete(complaint);
	    }


   //update the status of complaint
	public Complaint updateStatus(Long id, ComplaintStatus status) {	
		Complaint complaint = complaintDao.findById(id)
	            .orElseThrow(() -> new RuntimeException("Complaint not found with id: " + id));

	    complaint.setStatus(status);
	    return complaintDao.save(complaint);
		}


	    
	}


	 


