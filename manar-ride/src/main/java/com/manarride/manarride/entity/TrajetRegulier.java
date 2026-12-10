package com.manarride.manarride.entity;



import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import java.time.LocalTime;
import java.math.BigDecimal;

@Entity
@Table(name = "trajet_regulier")
@Getter
@Setter
@NoArgsConstructor
public class TrajetRegulier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_regulier")
    private Integer idRegulier;

    @ManyToOne
    @JoinColumn(name = "id_etudiant", nullable = false)
    private Etudiant etudiant;

    @Column(name = "ville_depart")
    private String villeDepart;

    private String destination;

    @Column(name = "heure_depart")
    private LocalTime heureDepart;

    private String jours;

    private BigDecimal prix;

    private Boolean actif = true;
}
