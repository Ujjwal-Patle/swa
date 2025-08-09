package com.cdac.DTO;
public interface RegionStatsProjection {
    String getRegion();
    Long getTotal();
    Long getResolved();
    Long getInProgress();
    Long getPending();
    Long getRejected();
}