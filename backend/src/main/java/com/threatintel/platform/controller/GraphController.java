package com.threatintel.platform.controller;

import com.threatintel.platform.model.Indicator;
import com.threatintel.platform.model.Relationship;
import com.threatintel.platform.repository.IndicatorRepository;
import com.threatintel.platform.repository.RelationshipRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/graph")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class GraphController {

    private final IndicatorRepository indicatorRepository;
    private final RelationshipRepository relationshipRepository;

    @GetMapping
    public Map<String, Object> getGraph() {
        List<Indicator> indicators = indicatorRepository.findAll();
        List<Relationship> relationships = relationshipRepository.findAll();

        List<Map<String, Object>> nodes = indicators.stream().map(i -> {
            Map<String, Object> node = new HashMap<>();
            node.put("id", i.getId().toString());
            node.put("label", i.getValue());
            node.put("type", i.getType());
            node.put("riskScore", i.getRiskScore());
            return node;
        }).toList();

        List<Map<String, Object>> edges = relationships.stream().map(r -> {
            Map<String, Object> edge = new HashMap<>();
            edge.put("source", r.getSourceId().toString());
            edge.put("target", r.getTargetId().toString());
            edge.put("type", r.getType());
            return edge;
        }).toList();

        Map<String, Object> response = new HashMap<>();
        response.put("nodes", nodes);
        response.put("edges", edges);

        return response;
    }
}
