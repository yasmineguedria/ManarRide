package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Evaluation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EvaluationRepository extends JpaRepository<Evaluation, Integer> {
    boolean existsByReservation_IdReservation(Integer idReservation);

}