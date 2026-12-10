
package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Integer> {

    List<Notification> findByEtudiant_IdEtudiantOrderByDateCreationDesc(
            Integer idEtudiant
    );
}
