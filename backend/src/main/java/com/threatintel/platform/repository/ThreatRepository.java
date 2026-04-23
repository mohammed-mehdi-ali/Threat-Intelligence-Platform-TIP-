package com.threatintel.platform.repository;

import com.threatintel.platform.model.Threat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ThreatRepository extends JpaRepository<Threat, UUID> {
}
