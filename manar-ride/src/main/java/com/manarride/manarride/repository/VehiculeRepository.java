package com.manarride.manarride.repository;


import com.manarride.manarride.entity.Vehicule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VehiculeRepository extends JpaRepository<Vehicule, Integer> {
    List<Vehicule> findByEtudiantIdEtudiant(Integer idEtudiant);
}