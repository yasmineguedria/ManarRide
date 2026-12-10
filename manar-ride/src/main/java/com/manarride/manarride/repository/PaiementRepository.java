package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Paiement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PaiementRepository extends JpaRepository<Paiement, Integer> {

    Optional<Paiement> findByReservation_IdReservation(Integer idReservation);

    boolean existsByReservation_IdReservation(Integer idReservation);
}