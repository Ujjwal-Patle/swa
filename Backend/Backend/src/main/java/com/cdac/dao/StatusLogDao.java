package com.cdac.dao;

import com.cdac.entities.StatusLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StatusLogDao extends JpaRepository<StatusLog, Long> {
    
    List<StatusLog> findByComplaintIdOrderByUpdatedAtDesc(Long complaintId);
    
    @Query("SELECT sl FROM StatusLog sl WHERE sl.complaint.id = :complaintId ORDER BY sl.updatedAt DESC")
    List<StatusLog> getStatusHistoryForComplaint(@Param("complaintId") Long complaintId);
    
    StatusLog findFirstByComplaintIdOrderByUpdatedAtDesc(Long complaintId);
} 