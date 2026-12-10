package com.manarride.manarride.repository;


import com.manarride.manarride.entity.Etudiant;
import com.manarride.manarride.entity.StatutValidation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EtudiantRepository extends JpaRepository<Etudiant, Integer> {
    Optional<Etudiant> findByEmail(String email);
    boolean existsByEmail(String email);
    List<Etudiant> findByStatutValidation(StatutValidation statut);

}