package com.threatintel.platform.service;

import com.threatintel.platform.model.Indicator;
import com.threatintel.platform.repository.IndicatorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class IndicatorService {

    private final IndicatorRepository indicatorRepository;
    private final AlertService alertService;

    public List<Indicator> getAllIndicators() {
        return indicatorRepository.findAll();
    }

    public Optional<Indicator> getIndicatorById(UUID id) {
        return indicatorRepository.findById(id);
    }

    @Transactional
    public Indicator addOrUpdateIndicator(Indicator incoming) {
        Optional<Indicator> existingOpt = indicatorRepository.findByValue(incoming.getValue());
        
        Indicator indicator;
        if (existingOpt.isPresent()) {
            indicator = existingOpt.get();
            indicator.setLastSeen(LocalDateTime.now());
            // Increase risk score based on frequency
            indicator.setRiskScore(calculateRiskScore(indicator.getRiskScore() + 10, incoming.getSource()));
        } else {
            indicator = incoming;
            indicator.setFirstSeen(LocalDateTime.now());
            indicator.setLastSeen(LocalDateTime.now());
            indicator.setRiskScore(calculateRiskScore(50, incoming.getSource()));
        }

        Indicator saved = indicatorRepository.save(indicator);

        // Check if we need to generate an alert
        if (saved.getRiskScore() > 80.0) {
            alertService.createAlert("HIGH", "High risk indicator detected: " + saved.getValue() + " (Score: " + saved.getRiskScore() + ")");
        } else if (saved.getRiskScore() > 60.0) {
            alertService.createAlert("MEDIUM", "Medium risk indicator detected: " + saved.getValue());
        }

        return saved;
    }

    private Integer calculateRiskScore(Integer baseScore, String source) {
        int score = baseScore;
        if ("AbuseIPDB".equalsIgnoreCase(source)) {
            score += 15;
        } else if ("URLHaus".equalsIgnoreCase(source)) {
            score += 10;
        }
        return Math.min(score, 100); // Max score is 100
    }
}
