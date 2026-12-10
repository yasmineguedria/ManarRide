
package com.manarride.manarride.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "notification")
@Getter
@Setter
@NoArgsConstructor
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_notification")
    private Integer idNotification;

    @ManyToOne
    @JoinColumn(name = "id_etudiant", nullable = false)
    private Etudiant etudiant;

    @Column(nullable = false, length = 255)
    private String contenu;

    private String type;

    @Column(name = "date_creation")
    private LocalDateTime dateCreation = LocalDateTime.now();

    private Boolean lue = false;

    // Expéditeur du message
    @ManyToOne
    @JoinColumn(name = "id_expediteur")
    private Etudiant expediteur;

    // Message concerné par la notification
    @ManyToOne
    @JoinColumn(name = "id_message")
    private Message message;
}
