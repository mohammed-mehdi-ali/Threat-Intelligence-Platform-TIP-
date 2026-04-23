package com.threatintel.platform.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.UUID;

@Entity
@Table(name = "threats")
@Data
public class Threat {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "indicator_id", nullable = false)
    private UUID indicatorId;

    private String category; // malware, phishing

    @Column(length = 1000)
    private String description;
}
