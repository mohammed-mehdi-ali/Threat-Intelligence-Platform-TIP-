package com.threatintel.platform.service;

import com.threatintel.platform.model.Alert;
import com.threatintel.platform.repository.AlertRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AlertService {

    private final AlertRepository alertRepository;

    @Transactional
    public Alert createAlert(String severity, String message) {
        Alert alert = Alert.builder()
                .severity(severity)
                .message(message)
                .build();
        return alertRepository.save(alert);
    }

    public List<Alert> getAllAlerts() {
        return alertRepository.findAllByOrderByCreatedAtDesc();
    }
}
