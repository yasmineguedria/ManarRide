
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { ManarserviceService } from '../manarservice.service';

@Component({
  selector: 'app-mes-reservations',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],

  templateUrl: './mes-reservations.component.html',
  styleUrl: './mes-reservations.component.css'
})
export class MesReservationsComponent implements OnInit {

  // Liste des réservations
  reservations: any[] = [];

  // Chargement et messages
  chargement = false;
  message = '';

  // Notes individuelles par réservation
  notes: { [id: number]: number } = {};

  // Commentaires individuels par réservation
  commentaires: { [id: number]: string } = {};

  // Identifiants des réservations déjà évaluées
  evaluationsEnvoyees: number[] = [];

  constructor(
    private reservationService: ManarserviceService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {

    // Récupérer l'étudiant connecté
    const donnees = localStorage.getItem('etudiant');

    if (!donnees) {
      this.message = 'Veuillez vous connecter.';
      return;
    }

    const etudiant = JSON.parse(donnees);

    const idEtudiant = etudiant.idEtudiant;

    if (!idEtudiant) {
      this.message = 'Identifiant étudiant introuvable.';
      return;
    }

    // Charger les réservations
    this.chargerReservations(idEtudiant);
  }

  // ==========================================
  // CHARGER LES RESERVATIONS
  // ==========================================

  chargerReservations(idEtudiant: number): void {

    this.chargement = true;
    this.message = '';

    this.reservationService
      .getMesReservations(idEtudiant)
      .subscribe({

        next: (data) => {

          this.reservations = data;

          this.chargement = false;

        },

        error: (erreur) => {

          console.error('Erreur réservations :', erreur);

          this.message = 'Erreur lors du chargement des réservations.';

          this.chargement = false;

        }

      });
  }

  // ==========================================
  // SELECTIONNER UNE NOTE
  // ==========================================

  selectionnerNote(
    idReservation: number,
    valeur: number
  ): void {

    this.notes[idReservation] = valeur;

  }

  // ==========================================
  // ENVOYER UNE EVALUATION
  // ==========================================

  envoyerEvaluation(idReservation: number): void {

    const note = this.notes[idReservation];

    const commentaire = this.commentaires[idReservation];

    // Vérifier la note
    if (!note || note < 1 || note > 5) {

      alert('Veuillez sélectionner une note entre 1 et 5.');

      return;
    }

    // Vérifier le commentaire
    if (!commentaire || !commentaire.trim()) {

      alert('Veuillez écrire un commentaire.');

      return;
    }

    // Préparer les données
    const evaluation = {

      note: note,

      commentaire: commentaire.trim()

    };

    // Appel API Spring Boot
    this.http.post(

      `http://localhost:8080/api/manar-ride/reservations/${idReservation}/evaluation`,

      evaluation

    ).subscribe({

      next: (resultat) => {

        console.log('Evaluation enregistrée :', resultat);

        alert('Votre évaluation a été envoyée avec succès !');

        // Masquer le formulaire pour cette réservation
        this.evaluationsEnvoyees.push(idReservation);

        // Réinitialiser les champs
        this.notes[idReservation] = 0;

        this.commentaires[idReservation] = '';

      },

      error: (erreur) => {

        console.error('Erreur évaluation :', erreur);

        const erreurMessage =
          typeof erreur.error === 'string'
            ? erreur.error
            : 'Erreur lors de l’envoi de votre évaluation.';

        alert(erreurMessage);

      }

    });

  }

}
