package com.threatintel.platform.repository;

import com.threatintel.platform.model.Indicator;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface IndicatorRepository extends JpaRepository<Indicator, UUID> {
    Optional<Indicator> findByValue(String value);
}
