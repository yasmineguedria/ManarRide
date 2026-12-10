package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Integer> {
    List<Reservation> findByEtudiantIdEtudiant(Integer idEtudiant);
    List<Reservation> findByTrajetIdTrajet(Integer idTrajet);
    boolean existsByTrajetIdTrajetAndEtudiantIdEtudiant(
            Integer idTrajet, Integer idEtudiant);
}