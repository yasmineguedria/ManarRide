
package com.manarride.manarride.repository;

import com.manarride.manarride.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Integer> {

    @Query("""
        SELECT m FROM Message m
        WHERE (m.expediteur.idEtudiant = :id1
        AND m.destinataire.idEtudiant = :id2)
        OR (m.expediteur.idEtudiant = :id2
        AND m.destinataire.idEtudiant = :id1)
        ORDER BY m.dateEnvoi ASC
    """)
    List<Message> getConversation(
            @Param("id1") Integer id1,
            @Param("id2") Integer id2
    );
}
