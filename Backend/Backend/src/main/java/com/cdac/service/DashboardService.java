package com.cdac.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cdac.DTO.RegionStatsDTO;
import com.cdac.DTO.RegionStatsProjection;
import com.cdac.dao.ComplaintDao;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class DashboardService {
	
	private final ComplaintDao complaintDao;

//     public List<RegionStatsDTO> getRegionStats() {
//        return complaintDao.getRegionWiseStats();
        
        public List<RegionStatsProjection> getStats() {
            return complaintDao.getRegionWiseStats();
        }
    

}
