package com.cdac.DTO;
import org.springframework.web.multipart.MultipartFile;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class ComplaintRequestDTO {

		
	    private String title;
	    private String description;
	    private String category;
	    private String city;
        private String region ;
	    private Double locationLat;
	    private Double locationLong;
	    private String imageUrl;

	    private Long reporterId;  // ID of the reporter (User)
	}


