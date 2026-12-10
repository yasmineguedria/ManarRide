package com.manarride.manarride.repository;

import com.manarride.manarride.entity.TrajetRegulier;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TrajetRegulierRepository extends JpaRepository<TrajetRegulier, Integer> {
    List<TrajetRegulier> findByEtudiantIdEtudiant(Integer idEtudiant);
}