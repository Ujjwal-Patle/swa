package com.cdac.DTO;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@Getter
@Setter
public class ApiResponse {
	private LocalDateTime timeStamp;
	private String message;
	private boolean success;
	
	public ApiResponse(String message) {
		super();
		this.message = message;
		this.timeStamp=LocalDateTime.now();
		this.success = true;
	}
	
	public ApiResponse(boolean success, String message) {
		super();
		this.success = success;
		this.message = message;
		this.timeStamp=LocalDateTime.now();
	}
}
