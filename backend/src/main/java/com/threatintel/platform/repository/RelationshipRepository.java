package com.threatintel.platform.repository;

import com.threatintel.platform.model.Relationship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface RelationshipRepository extends JpaRepository<Relationship, UUID> {
    List<Relationship> findBySourceId(UUID sourceId);
    List<Relationship> findByTargetId(UUID targetId);
}
