package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Trajet;
import com.manarride.manarride.entity.StatutTrajet;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TrajetRepository extends JpaRepository<Trajet, Integer> {

    List<Trajet> findByStatut(StatutTrajet statut);
    List<Trajet> findByEtudiant_IdEtudiant(Integer idEtudiant);
    List<Trajet> findByVilleDepartIgnoreCaseAndDestinationIgnoreCaseAndDateTrajet(
            String villeDepart,
            String destination,
            LocalDate dateTrajet
    );


}