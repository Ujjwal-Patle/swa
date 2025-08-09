package com.cdac.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegionStatsDTO {
    private String region;
    private long total;
    private long resolved;
    private long inProgress;
    private long pending;
    private long rejected;

    public RegionStatsDTO(String region, long total, long resolved, long inProgress, long pending, long rejected) {
        this.region = region;
        this.total = total;
        this.resolved = resolved;
        this.inProgress = inProgress;
        this.pending = pending;
        this.rejected = rejected;
    }

}
