package com.manarride.manarride.entity;



import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalTime;
import java.math.BigDecimal;

@Entity
@Table(name = "trajet")
@Getter
@Setter
@NoArgsConstructor
public class Trajet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_trajet")
    private Integer idTrajet;

    @ManyToOne
    @JoinColumn(name = "id_etudiant", nullable = false)
    private Etudiant etudiant;

    @ManyToOne
    @JoinColumn(name = "id_vehicule", nullable = false)
    private Vehicule vehicule;

    @Column(name = "ville_depart", nullable = false)
    private String villeDepart;

    @Column(name = "adresse_depart")
    private String adresseDepart;

    @Column(nullable = false)
    private String destination;

    @Column(name = "date_trajet", nullable = false)
    private LocalDate dateTrajet;

    @Column(name = "heure_depart", nullable = false)
    private LocalTime heureDepart;

    @Column(name = "places_totales", nullable = false)
    private Integer placesTotales;

    @Column(name = "places_disponibles", nullable = false)
    private Integer placesDisponibles;

    private BigDecimal prix = BigDecimal.ZERO;

    private String description;

    @Enumerated(EnumType.STRING)
    private StatutTrajet statut = StatutTrajet.OUVERT;
}
