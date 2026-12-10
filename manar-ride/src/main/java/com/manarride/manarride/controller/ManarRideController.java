
package com.manarride.manarride.controller;

import com.manarride.manarride.DTO.AuthResponse;
import com.manarride.manarride.DTO.ConnexionRequest;
import com.manarride.manarride.DTO.MessageRequest;
import com.manarride.manarride.entity.*;
import com.manarride.manarride.repository.PaiementRepository;
import com.manarride.manarride.service.ManarRideService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/manar-ride")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ManarRideController {

    private final ManarRideService service;
    PaiementRepository paiementRepository;

    // ================= ETUDIANTS =================
    @GetMapping("/trajets/{idTrajet}/reservations")
    public List<Reservation> getReservationsTrajet(
            @PathVariable Integer idTrajet) {
        return service.getReservationsTrajet(idTrajet);
    }
    @PostMapping("/etudiants")
    public Etudiant ajouterEtudiant(@RequestBody Etudiant etudiant) {
        return service.ajouterEtudiant(etudiant);
    }

    @GetMapping("/etudiants")
    public List<Etudiant> getEtudiants() {
        return service.getTousLesEtudiants();
    }

    @GetMapping("/etudiants/{id}")
    public Etudiant getEtudiant(@PathVariable Integer id) {
        return service.getEtudiant(id);
    }

    @PutMapping("/etudiants/{id}")
    public Etudiant modifierEtudiant(
            @PathVariable Integer id,
            @RequestBody Etudiant etudiant) {
        return service.modifierEtudiant(id, etudiant);
    }

    @DeleteMapping("/etudiants/{id}")
    public String supprimerEtudiant(@PathVariable Integer id) {
        service.supprimerEtudiant(id);
        return "Étudiant supprimé avec succès.";
    }

    // ================= VEHICULES =================

    @PostMapping("/etudiants/{idEtudiant}/vehicules")
    public Vehicule ajouterVehicule(
            @PathVariable Integer idEtudiant,
            @RequestBody Vehicule vehicule) {
        return service.ajouterVehicule(idEtudiant, vehicule);
    }

    @GetMapping("/etudiants/{idEtudiant}/vehicules")
    public List<Vehicule> getVehicules(
            @PathVariable Integer idEtudiant) {
        return service.getVehiculesEtudiant(idEtudiant);
    }

    // ================= TRAJETS =================

    @PostMapping("/etudiants/{idEtudiant}/vehicules/{idVehicule}/trajets")
    public Trajet ajouterTrajet(
            @PathVariable Integer idEtudiant,
            @PathVariable Integer idVehicule,
            @RequestBody Trajet trajet) {
        return service.ajouterTrajet(idEtudiant, idVehicule, trajet);
    }

    @GetMapping("/trajets")
    public List<Trajet> getTrajets() {
        return service.getTousLesTrajets();
    }

    @GetMapping("/trajets/rechercher")
    public List<Trajet> rechercherTrajets(
            @RequestParam String depart,
            @RequestParam String destination,
            @RequestParam LocalDate date) {
        return service.rechercherTrajets(depart, destination, date);
    }


    // ================= RESERVATIONS =================

    @PostMapping("/trajets/{idTrajet}/reservations")
    public Reservation reserverTrajet(
            @PathVariable Integer idTrajet,
            @RequestParam Integer idEtudiant,
            @RequestParam Integer nombrePlaces) {
        return service.reserverTrajet(
                idTrajet, idEtudiant, nombrePlaces);
    }

    @PutMapping("/reservations/{id}/traiter")
    public Reservation traiterReservation(
            @PathVariable Integer id,
            @RequestParam boolean accepter) {
        return service.traiterReservation(id, accepter);
    }

    @GetMapping("/etudiants/{idEtudiant}/reservations")
    public List<Reservation> getReservationsEtudiant(
            @PathVariable Integer idEtudiant) {
        return service.getReservationsEtudiant(idEtudiant);
    }


    // ================= AUTRES FONCTIONNALITES =================

    @GetMapping("/trajets-reguliers")
    public List<TrajetRegulier> getTrajetsReguliers() {
        return service.getTrajetsReguliers();
    }


    @GetMapping("/evaluations")
    public List<Evaluation> getEvaluations() {
        return service.getEvaluations();
    }

    @GetMapping("/signalements")
    public List<Signalement> getSignalements() {
        return service.getSignalements();
    }

    @GetMapping("/etablissements")
    public List<Etablissement> getEtablissements() {
        return service.getEtablissements();
    }
    // ================= AUTHENTIFICATION =================

    @PostMapping("/auth/connexion")
    public ResponseEntity<?> connexion(
            @RequestBody ConnexionRequest request) {

        try {
            AuthResponse response = service.connexion(request);
            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

// ================= INSCRIPTION ET VALIDATION =================

    // Inscription d'un étudiant
    @PostMapping("/auth/inscription")
    public ResponseEntity<?> inscrireEtudiant(
            @RequestBody Etudiant etudiant) {

        try {
            Etudiant resultat = service.inscrireEtudiant(etudiant);
            return ResponseEntity.ok(
                    "Votre demande d'inscription a été envoyée. " +
                            "Veuillez attendre la validation de l'administrateur."
            );

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    // Consulter les demandes en attente
    @GetMapping("/admin/inscriptions/en-attente")
    public List<Etudiant> getDemandesEnAttente() {
        return service.getDemandesEnAttente();
    }


    // Accepter ou refuser une inscription
    @PutMapping("/admin/inscriptions/{id}/traiter")
    public ResponseEntity<?> traiterInscription(
            @PathVariable Integer id,
            @RequestParam boolean accepter) {

        try {
            Etudiant resultat = service.traiterInscription(id, accepter);
            return ResponseEntity.ok(resultat);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
// ================= PAIEMENT =================

    // Effectuer un paiement simulé
    @PostMapping("/reservations/{idReservation}/payer")
    public ResponseEntity<?> payerReservation(
            @PathVariable Integer idReservation) {

        try {
            Paiement paiement = service.payerReservation(idReservation);

            return ResponseEntity.ok(paiement);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Récupérer le contact du covoitureur après paiement
    @GetMapping("/reservations/{idReservation}/contact")
    public ResponseEntity<?> getContactCovoitureur(
            @PathVariable Integer idReservation) {

        try {
            return ResponseEntity.ok(
                    service.getContactCovoitureur(idReservation)
            );

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    @GetMapping("/reservations/{idReservation}/paiement")
    public ResponseEntity<?> getPaiementReservation(
            @PathVariable Integer idReservation) {

        return paiementRepository
                .findByReservation_IdReservation(idReservation)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // Consulter toutes les demandes reçues par un covoitureur
    @GetMapping("/etudiants/{idEtudiant}/demandes-recues")
    public List<Reservation> getDemandesRecues(
            @PathVariable Integer idEtudiant) {

        return service.getDemandesRecues(idEtudiant);
    }
    // ================= AJOUTER UNE EVALUATION =================
    @PostMapping("/reservations/{idReservation}/evaluation")
    public ResponseEntity<?> ajouterEvaluation(
            @PathVariable Integer idReservation,
            @RequestBody Evaluation evaluation) {

        try {
            Evaluation resultat = service.ajouterEvaluation(idReservation, evaluation);
            return ResponseEntity.ok(resultat);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    @DeleteMapping("/trajets/{idTrajet}")
    public ResponseEntity<?> supprimerTrajet(
            @PathVariable Integer idTrajet,
            @RequestParam Integer idEtudiant) {

        try {
            service.supprimerTrajet(idTrajet, idEtudiant);
            return ResponseEntity.ok("Trajet supprimé avec succès.");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    @GetMapping("/etudiants/{idEtudiant}/trajets")
    public ResponseEntity<?> consulterMesTrajets(
            @PathVariable Integer idEtudiant) {

        return ResponseEntity.ok(service.consulterMesTrajets(idEtudiant));
    }

    // Envoyer un message
    @PostMapping("/messages")
    public ResponseEntity<?> envoyerMessage(
            @RequestBody MessageRequest request) {

        try {
            return ResponseEntity.ok(service.envoyerMessage(request));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    // Consulter une conversation
    @GetMapping("/messages/conversation")
    public ResponseEntity<?> consulterConversation(
            @RequestParam Integer id1,
            @RequestParam Integer id2) {

        try {
            return ResponseEntity.ok(
                    service.consulterConversation(id1, id2)
            );
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    // Consulter les notifications d'un étudiant
    @GetMapping("/notifications/{idEtudiant}")
    public ResponseEntity<?> consulterNotifications(
            @PathVariable Integer idEtudiant) {

        return ResponseEntity.ok(
                service.consulterNotifications(idEtudiant)
        );
    }


    // Marquer une notification comme lue
    @PutMapping("/notifications/{idNotification}/lue")
    public ResponseEntity<?> marquerNotificationLue(
            @PathVariable Integer idNotification) {

        try {
            service.marquerNotificationLue(idNotification);
            return ResponseEntity.ok("Notification marquée comme lue.");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

}
