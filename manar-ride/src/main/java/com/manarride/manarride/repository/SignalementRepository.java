package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Signalement;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SignalementRepository extends JpaRepository<Signalement, Integer> {
}