
package com.manarride.manarride.service;

import com.manarride.manarride.DTO.AuthResponse;
import com.manarride.manarride.DTO.ConnexionRequest;
import com.manarride.manarride.DTO.MessageRequest;
import com.manarride.manarride.DTO.MessageDTO;
import com.manarride.manarride.DTO.NotificationDTO;


import com.manarride.manarride.entity.*;
import com.manarride.manarride.repository.*;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.manarride.manarride.entity.Message;
import com.manarride.manarride.entity.Notification;
import com.manarride.manarride.entity.Etudiant;
import com.manarride.manarride.repository.MessageRepository;
import com.manarride.manarride.repository.NotificationRepository;
import com.manarride.manarride.repository.EtudiantRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class ManarRideService {

    private final EtudiantRepository etudiantRepository;
    private final VehiculeRepository vehiculeRepository;
    private final TrajetRepository trajetRepository;
    private final TrajetRegulierRepository trajetRegulierRepository;
    private final ReservationRepository reservationRepository;
    private final NotificationRepository notificationRepository;
    private final MessageRepository messageRepository;
    private final EvaluationRepository evaluationRepository;
    private final SignalementRepository signalementRepository;
    private final EtablissementRepository etablissementRepository;
    private final PasswordEncoder passwordEncoder;
    private final  PaiementRepository paiementRepository;
    // ================= ETUDIANTS =================

    public Etudiant ajouterEtudiant(Etudiant etudiant) {

        if (etudiantRepository.existsByEmail(etudiant.getEmail())) {
            throw new IllegalArgumentException("Cet email existe déjà.");
        }

        // Chiffrer le mot de passe avant l'enregistrement
        etudiant.setMotDePasse(
                passwordEncoder.encode(etudiant.getMotDePasse())
        );

        return etudiantRepository.save(etudiant);
    }

    @Transactional(readOnly = true)
    public List<Etudiant> getTousLesEtudiants() {
        return etudiantRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Etudiant getEtudiant(Integer id) {
        return etudiantRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Étudiant introuvable : " + id));
    }

    public Etudiant modifierEtudiant(Integer id, Etudiant donnees) {
        Etudiant etudiant = getEtudiant(id);
        etudiant.setNom(donnees.getNom());
        etudiant.setPrenom(donnees.getPrenom());
        etudiant.setEmail(donnees.getEmail());
        etudiant.setTelephone(donnees.getTelephone());
        etudiant.setPhoto(donnees.getPhoto());
        return etudiantRepository.save(etudiant);
    }

    public void supprimerEtudiant(Integer id) {
        etudiantRepository.delete(getEtudiant(id));
    }

    // ================= VEHICULES =================

    public Vehicule ajouterVehicule(Integer idEtudiant, Vehicule vehicule) {
        Etudiant etudiant = getEtudiant(idEtudiant);
        vehicule.setEtudiant(etudiant);
        return vehiculeRepository.save(vehicule);
    }

    @Transactional(readOnly = true)
    public List<Vehicule> getVehiculesEtudiant(Integer idEtudiant) {
        return vehiculeRepository.findByEtudiantIdEtudiant(idEtudiant);
    }

    // ================= TRAJETS =================

    public Trajet ajouterTrajet(Integer idEtudiant,
                                Integer idVehicule,
                                Trajet trajet) {

        Etudiant etudiant = getEtudiant(idEtudiant);

        Vehicule vehicule = vehiculeRepository.findById(idVehicule)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Véhicule introuvable : " + idVehicule));

        if (!vehicule.getEtudiant().getIdEtudiant().equals(idEtudiant)) {
            throw new IllegalArgumentException(
                    "Ce véhicule n'appartient pas à cet étudiant.");
        }

        if (trajet.getDateTrajet().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "La date du trajet ne peut pas être dans le passé.");
        }

        if (trajet.getPlacesTotales() == null ||
                trajet.getPlacesTotales() <= 0) {
            throw new IllegalArgumentException(
                    "Le nombre de places doit être positif.");
        }

        trajet.setEtudiant(etudiant);
        trajet.setVehicule(vehicule);
        trajet.setPlacesDisponibles(trajet.getPlacesTotales());
        trajet.setStatut(StatutTrajet.OUVERT);

        return trajetRepository.save(trajet);
    }
    public Etudiant inscrireEtudiant(Etudiant etudiant) {

        if (etudiantRepository.existsByEmail(etudiant.getEmail())) {
            throw new RuntimeException("Cet email est déjà utilisé.");
        }

        etudiant.setMotDePasse(
                passwordEncoder.encode(etudiant.getMotDePasse())
        );

        etudiant.setStatutValidation(StatutValidation.EN_ATTENTE);
        etudiant.setRole(Role.ETUDIANT);

        return etudiantRepository.save(etudiant);
    }
    public List<Etudiant> getDemandesEnAttente() {
        return etudiantRepository.findByStatutValidation(
                StatutValidation.EN_ATTENTE
        );
    }
    public Etudiant traiterInscription(Integer id, boolean accepter) {

        Etudiant etudiant = etudiantRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Étudiant introuvable.")
                );

        if (etudiant.getStatutValidation() != StatutValidation.EN_ATTENTE) {
            throw new RuntimeException("Cette demande a déjà été traitée.");
        }

        if (accepter) {
            etudiant.setStatutValidation(StatutValidation.ACCEPTE);
        } else {
            etudiant.setStatutValidation(StatutValidation.REFUSE);
        }

        return etudiantRepository.save(etudiant);
    }
    @Transactional(readOnly = true)
    public List<Trajet> getTousLesTrajets() {
        return trajetRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Trajet> rechercherTrajets(String depart,
                                          String destination,
                                          LocalDate date) {
        return trajetRepository
                .findByVilleDepartIgnoreCaseAndDestinationIgnoreCaseAndDateTrajet(
                        depart, destination, date);
    }

    public void supprimerTrajet(Integer id) {
        Trajet trajet = trajetRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Trajet introuvable : " + id));
        trajetRepository.delete(trajet);
    }

    // ================= RESERVATIONS =================

    public Reservation reserverTrajet(Integer idTrajet,
                                      Integer idEtudiant,
                                      Integer nombrePlaces) {

        Trajet trajet = trajetRepository.findById(idTrajet)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Trajet introuvable."));

        Etudiant etudiant = getEtudiant(idEtudiant);

        if (trajet.getEtudiant().getIdEtudiant().equals(idEtudiant)) {
            throw new IllegalArgumentException(
                    "Tu ne peux pas réserver ton propre trajet.");
        }

        if (trajet.getStatut() != StatutTrajet.OUVERT) {
            throw new IllegalArgumentException(
                    "Ce trajet n'est pas ouvert aux réservations.");
        }

        if (nombrePlaces == null || nombrePlaces <= 0) {
            throw new IllegalArgumentException(
                    "Le nombre de places doit être positif.");
        }

        if (nombrePlaces > trajet.getPlacesDisponibles()) {
            throw new IllegalArgumentException(
                    "Il n'y a pas assez de places disponibles.");
        }

        if (reservationRepository.existsByTrajetIdTrajetAndEtudiantIdEtudiant(
                idTrajet, idEtudiant)) {
            throw new IllegalArgumentException(
                    "Tu as déjà réservé ce trajet.");
        }

        Reservation reservation = new Reservation();
        reservation.setTrajet(trajet);
        reservation.setEtudiant(etudiant);
        reservation.setNombrePlaces(nombrePlaces);
        reservation.setStatut(StatutReservation.EN_ATTENTE);

        return reservationRepository.save(reservation);
    }

    public Reservation traiterReservation(Integer idReservation,
                                          boolean accepter) {

        Reservation reservation = reservationRepository.findById(idReservation)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Réservation introuvable."));

        if (reservation.getStatut() != StatutReservation.EN_ATTENTE) {
            throw new IllegalArgumentException(
                    "Cette réservation a déjà été traitée.");
        }

        Trajet trajet = reservation.getTrajet();

        if (accepter) {
            int places = reservation.getNombrePlaces();

            if (places > trajet.getPlacesDisponibles()) {
                throw new IllegalArgumentException(
                        "Nombre de places insuffisant.");
            }

            trajet.setPlacesDisponibles(
                    trajet.getPlacesDisponibles() - places);

            if (trajet.getPlacesDisponibles() == 0) {
                trajet.setStatut(StatutTrajet.COMPLET);
            }

            reservation.setStatut(StatutReservation.ACCEPTEE);

        } else {
            reservation.setStatut(StatutReservation.REFUSEE);
        }

        trajetRepository.save(trajet);
        return reservationRepository.save(reservation);
    }

    @Transactional(readOnly = true)
    public List<Reservation> getReservationsEtudiant(Integer idEtudiant) {
        return reservationRepository.findByEtudiantIdEtudiant(idEtudiant);
    }


    // ================= AUTRES ENTITES =================

    @Transactional(readOnly = true)
    public List<TrajetRegulier> getTrajetsReguliers() {
        return trajetRegulierRepository.findAll();
    }




    @Transactional(readOnly = true)
    public List<Evaluation> getEvaluations() {
        return evaluationRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Signalement> getSignalements() {
        return signalementRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Etablissement> getEtablissements() {
        return etablissementRepository.findAll();
    }
    // ================= AUTHENTIFICATION =================
    @Value("${admin.email}")
    private String adminEmail;

    @Value("${admin.password}")
    private String adminPassword;
    public AuthResponse connexion(ConnexionRequest request) {

        // Connexion administrateur
        if (request.getEmail().equals(adminEmail)
                && request.getMotDePasse().equals(adminPassword)) {

            return new AuthResponse(
                    null,
                    adminEmail,
                    "Connexion administrateur réussie",
                    Role.ADMIN
            );
        }

        // Recherche de l'étudiant
        Etudiant etudiant = etudiantRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Email ou mot de passe incorrect"
                        ));

        // Vérification du mot de passe
        boolean motDePasseCorrect = passwordEncoder.matches(
                request.getMotDePasse(),
                etudiant.getMotDePasse()
        );

        if (!motDePasseCorrect) {
            throw new RuntimeException(
                    "Email ou mot de passe incorrect"
            );
        }

        // Vérification de validation de l'inscription
        if (etudiant.getStatutValidation() != StatutValidation.ACCEPTE) {
            throw new RuntimeException(
                    "Votre inscription n'a pas encore été acceptée par l'administrateur."
            );
        }

        return new AuthResponse(
                etudiant.getIdEtudiant(),
                etudiant.getEmail(),
                "Connexion réussie",
                Role.ETUDIANT
        );
    }
    // Effectuer un paiement simulé
    public Paiement payerReservation(Integer idReservation) {

        Reservation reservation = reservationRepository
                .findById(idReservation)
                .orElseThrow(() ->
                        new RuntimeException("Réservation introuvable"));

        // Vérifier que la réservation est acceptée
        if (reservation.getStatut() != StatutReservation.ACCEPTEE) {
            throw new RuntimeException(
                    "La réservation doit être acceptée avant le paiement"
            );
        }

        // Vérifier si elle est déjà payée
        if (paiementRepository.findByReservation_IdReservation(idReservation).isPresent()) {
            throw new RuntimeException("Cette réservation est déjà payée");
        }

        // Calculer le montant
        // Hypothèse : prix = prix d'une place et nombrePlaces = places réservées
        BigDecimal montant = reservation.getTrajet()
                .getPrix()
                .multiply(BigDecimal.valueOf(reservation.getNombrePlaces()));        Paiement paiement = new Paiement();
        paiement.setMontant(montant);
        paiement.setDatePaiement(java.time.LocalDateTime.now());
        paiement.setStatut(StatutPaiement.PAYE);
        paiement.setReservation(reservation);

        return paiementRepository.save(paiement);
    }
    public Map<String, Object> getContactCovoitureur(Integer idReservation) {

        Reservation reservation = reservationRepository.findById(idReservation)
                .orElseThrow(() ->
                        new RuntimeException("Réservation introuvable"));

        // Vérifier que le paiement existe et qu'il est confirmé
        Paiement paiement = paiementRepository
                .findByReservation_IdReservation(idReservation)
                .orElseThrow(() ->
                        new RuntimeException("Vous devez payer avant d'accéder au contact."));

        if (paiement.getStatut() != StatutPaiement.PAYE) {
            throw new RuntimeException("Le paiement n'est pas confirmé.");
        }

        // Récupérer le covoitureur qui a proposé le trajet
        Etudiant covoitureur = reservation.getTrajet().getEtudiant();

        Map<String, Object> contact = new HashMap<>();

        contact.put("nom", covoitureur.getNom());
        contact.put("prenom", covoitureur.getPrenom());
        contact.put("telephone", covoitureur.getTelephone());
        contact.put("email", covoitureur.getEmail());

        return contact;
    }
    public List<Reservation> getReservationsTrajet(Integer idTrajet) {
        return reservationRepository.findByTrajetIdTrajet(idTrajet);
    }
    // Consulter toutes les demandes reçues par un covoitureur
    @Transactional(readOnly = true)
    public List<Reservation> getDemandesRecues(Integer idCovoitureur) {

        return trajetRepository.findAll().stream()

                // Garder uniquement les trajets publiés par ce covoitureur
                .filter(trajet ->
                        trajet.getEtudiant() != null &&
                                trajet.getEtudiant().getIdEtudiant().equals(idCovoitureur)
                )

                // Récupérer les réservations de chacun de ses trajets
                .flatMap(trajet ->
                        reservationRepository
                                .findByTrajetIdTrajet(trajet.getIdTrajet())
                                .stream()
                )

                .toList();
    }
    // ================= EVALUATION =================
    public Evaluation ajouterEvaluation(Integer idReservation, Evaluation evaluation) {

        // Vérifier que la réservation existe
        Reservation reservation = reservationRepository.findById(idReservation)
                .orElseThrow(() -> new RuntimeException("Réservation introuvable"));

        // Vérifier que la réservation est acceptée
        if (reservation.getStatut() != StatutReservation.ACCEPTEE) {
            throw new RuntimeException(
                    "Vous devez avoir une réservation acceptée pour évaluer le covoitureur."
            );
        }

        // Vérifier si cette réservation a déjà été évaluée
        if (evaluationRepository.existsByReservation_IdReservation(idReservation)) {
            throw new RuntimeException("Cette réservation a déjà été évaluée.");
        }

        // Vérifier la note
        if (evaluation.getNote() == null ||
                evaluation.getNote() < 1 ||
                evaluation.getNote() > 5) {
            throw new RuntimeException("La note doit être comprise entre 1 et 5.");
        }

        // Associer l'évaluation à la réservation
        evaluation.setReservation(reservation);
        evaluation.setDateEvaluation(LocalDateTime.now());

        return evaluationRepository.save(evaluation);
    }
    public void supprimerTrajet(Integer idTrajet, Integer idEtudiant) {

        Trajet trajet = trajetRepository.findById(idTrajet)
                .orElseThrow(() -> new RuntimeException("Trajet introuvable"));

        if (!trajet.getEtudiant().getIdEtudiant().equals(idEtudiant)) {
            throw new RuntimeException("Vous ne pouvez pas supprimer ce trajet.");
        }

        trajetRepository.delete(trajet);
    }
    public List<Trajet> consulterMesTrajets(Integer idEtudiant) {
        return trajetRepository.findByEtudiant_IdEtudiant(idEtudiant);
    }


    // Envoyer un message et créer une notification
    @Transactional
    public MessageDTO envoyerMessage(MessageRequest request) {

        // 1. Récupérer l'expéditeur
        Etudiant expediteur = etudiantRepository.findById(request.expediteurId())
                .orElseThrow(() -> new RuntimeException("Expéditeur introuvable"));

        // 2. Récupérer le destinataire
        Etudiant destinataire = etudiantRepository.findById(request.destinataireId())
                .orElseThrow(() -> new RuntimeException("Destinataire introuvable"));

        // 3. Vérifier le contenu
        if (request.contenu() == null || request.contenu().isBlank()) {
            throw new RuntimeException("Le message ne peut pas être vide.");
        }

        // 4. Créer et enregistrer le message
        Message message = new Message();
        message.setExpediteur(expediteur);
        message.setDestinataire(destinataire);
        message.setContenu(request.contenu().trim());
        message.setDateEnvoi(LocalDateTime.now());
        message.setLu(false);

        Message saved = messageRepository.save(message);

        // 5. Créer la notification
        Notification notification = new Notification();

        notification.setEtudiant(destinataire);
        notification.setExpediteur(expediteur); // IMPORTANT
        notification.setMessage(saved);          // IMPORTANT
        notification.setExpediteur(expediteur);
        notification.setMessage(saved);
        notification.setContenu("Vous avez reçu un nouveau message.");
        notification.setType("MESSAGE");
        notification.setDateCreation(LocalDateTime.now());
        notification.setLue(false);

        // 6. Enregistrer la notification
        notificationRepository.save(notification);

        // 7. Retourner le message
        return convertirMessageDTO(saved);
    }

    // Consulter la conversation entre deux étudiants
    public List<MessageDTO> consulterConversation(
            Integer id1, Integer id2) {

        List<Message> messages =
                messageRepository.getConversation(id1, id2);

        // Marquer comme lus les messages reçus par l'étudiant id1
        for (Message message : messages) {
            if (message.getDestinataire().getIdEtudiant().equals(id1)) {
                message.setLu(true);
            }
        }

        messageRepository.saveAll(messages);

        return messages.stream()
                .map(this::convertirMessageDTO)
                .toList();
    }


    // Consulter les notifications d'un étudiant
    public List<NotificationDTO> consulterNotifications(Integer idEtudiant) {

        return notificationRepository
                .findByEtudiant_IdEtudiantOrderByDateCreationDesc(idEtudiant)
                .stream()
                .map(n -> new NotificationDTO(
                        n.getIdNotification(),
                        n.getContenu(),
                        n.getType(),
                        n.getDateCreation(),
                        n.getLue(),
                        n.getExpediteur() != null
                                ? n.getExpediteur().getIdEtudiant()
                                : null,
                        n.getMessage() != null
                                ? n.getMessage().getIdMessage()
                                : null
                ))
                .toList();
    }



    // Marquer une notification comme lue
    public void marquerNotificationLue(Integer idNotification) {

        Notification notification = notificationRepository.findById(idNotification)
                .orElseThrow(() -> new RuntimeException("Notification introuvable"));

        notification.setLue(true);
        notificationRepository.save(notification);
    }


    // Conversion Message vers MessageDTO
    private MessageDTO convertirMessageDTO(Message message) {

        return new MessageDTO(
                message.getIdMessage(),
                message.getExpediteur().getIdEtudiant(),
                message.getDestinataire().getIdEtudiant(),
                message.getContenu(),
                message.getDateEnvoi(),
                message.getLu()
        );
    }
    @Transactional
    public Message envoyerMessage(Integer expediteurId,
                                  Integer destinataireId,
                                  String contenu) {

        // 1. Récupérer l'expéditeur
        Etudiant expediteur = etudiantRepository.findById(expediteurId)
                .orElseThrow(() -> new RuntimeException("Expéditeur introuvable"));

        // 2. Récupérer le destinataire
        Etudiant destinataire = etudiantRepository.findById(destinataireId)
                .orElseThrow(() -> new RuntimeException("Destinataire introuvable"));

        // 3. Créer et enregistrer le message
        Message message = new Message();
        message.setExpediteur(expediteur);
        message.setDestinataire(destinataire);
        message.setContenu(contenu);
        message.setDateEnvoi(LocalDateTime.now());
        message.setLu(false);

        Message messageEnregistre = messageRepository.save(message);

        // 4. Créer la notification
        // 5. Créer la notification
        Notification notification = new Notification();
        Message saved = messageRepository.save(message);
        notification.setEtudiant(destinataire);
        notification.setExpediteur(expediteur);
        notification.setMessage(saved);
        notification.setContenu("Vous avez reçu un nouveau message.");
        notification.setType("MESSAGE");
        notification.setDateCreation(LocalDateTime.now());
        notification.setLue(false);

// 6. Enregistrer la notification
        notificationRepository.save(notification);


        return messageEnregistre;
    }
    }

