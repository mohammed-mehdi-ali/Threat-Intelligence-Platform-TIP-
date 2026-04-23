package com.threatintel.platform.controller;

import com.threatintel.platform.model.Indicator;
import com.threatintel.platform.repository.IndicatorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/indicators")
@CrossOrigin(origins = "*")
public class IndicatorController {

    @Autowired
    private IndicatorRepository indicatorRepository;

    @GetMapping
    public List<Indicator> getAllIndicators() {
        return indicatorRepository.findAll();
    }

    @PostMapping
    public Indicator createIndicator(@RequestBody Indicator indicator) {
        return indicatorRepository.save(indicator);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Indicator> getIndicatorById(@PathVariable UUID id) {
        return indicatorRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
