package com.cdac.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.cdac.DTO.RegionStatsProjection;
import com.cdac.entities.Complaint;

public interface ComplaintDao extends JpaRepository<Complaint, Long> {

	List<Complaint> findByReporterId(Long reporterId);
	
	java.util.Optional<Complaint> findByToken(String token);
	
	//for stats
	@Query(value = """
	        SELECT 
	            region AS region,
	            COUNT(*) AS total,
	            SUM(CASE WHEN status = 'RESOLVED' THEN 1 ELSE 0 END) AS resolved,
	            SUM(CASE WHEN status = 'IN_PROGRESS' THEN 1 ELSE 0 END) AS inProgress,
	            SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) AS pending,
	            SUM(CASE WHEN status = 'REJECTED' THEN 1 ELSE 0 END) AS rejected
	        FROM complaints
	        GROUP BY region
	    """, nativeQuery = true)
	    List<RegionStatsProjection> getRegionWiseStats();

	 // Fetch complaints assigned to a particular volunteer
    @Query("SELECT c FROM Complaint c WHERE c.assignedTo.id = :userId")
    List<Complaint> findByAssignedToId(Long userId);
}
