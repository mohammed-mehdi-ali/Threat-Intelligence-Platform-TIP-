package com.threatintel.platform.controller;

import com.threatintel.platform.model.Relationship;
import com.threatintel.platform.repository.RelationshipRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/relationships")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RelationshipController {

    private final RelationshipRepository relationshipRepository;

    @GetMapping
    public List<Relationship> getAllRelationships() {
        return relationshipRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Relationship> createRelationship(@RequestBody Relationship relationship) {
        // Simple deduplication logic
        List<Relationship> existing = relationshipRepository.findBySourceId(relationship.getSourceId());
        for (Relationship r : existing) {
            if (r.getTargetId().equals(relationship.getTargetId()) && r.getType().equals(relationship.getType())) {
                return ResponseEntity.ok(r);
            }
        }
        return ResponseEntity.ok(relationshipRepository.save(relationship));
    }
}
