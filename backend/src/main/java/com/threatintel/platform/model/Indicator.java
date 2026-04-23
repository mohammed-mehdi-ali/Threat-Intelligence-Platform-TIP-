package com.threatintel.platform.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "indicators")
@Data
public class Indicator {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String type; // IP, URL, HASH

    @Column(nullable = false)
    private String value;

    private String source;

    @Column(name = "risk_score")
    private Integer riskScore;

    @Column(name = "first_seen")
    private LocalDateTime firstSeen;

    @Column(name = "last_seen")
    private LocalDateTime lastSeen;

    @PrePersist
    protected void onCreate() {
        firstSeen = LocalDateTime.now();
        lastSeen = firstSeen;
        if (riskScore == null) riskScore = 0;
    }

    @PreUpdate
    protected void onUpdate() {
        lastSeen = LocalDateTime.now();
    }
}
