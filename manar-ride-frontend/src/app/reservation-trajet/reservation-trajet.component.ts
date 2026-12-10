
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ManarserviceService } from '../manarservice.service';

@Component({
  selector: 'app-reservation-trajet',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reservation-trajet.component.html',
  styleUrl: './reservation-trajet.component.css'
})
export class ReservationTrajetComponent implements OnInit {

  trajet: any = null;

  idEtudiant = 0;
  nombrePlaces = 1;

  reservation: any = null;
  paiement: any = null;
  contact: any = null;

  chargement = false;
  message = '';
  erreur = '';

  constructor(
    private trajetService: ManarserviceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    // 1. Récupérer l'étudiant connecté
    const donneesEtudiant =
      localStorage.getItem('etudiant') ||
      sessionStorage.getItem('user');

    let utilisateur: any = {};

    try {
      utilisateur = donneesEtudiant
        ? JSON.parse(donneesEtudiant)
        : {};
    } catch (e) {
      console.error('Données utilisateur invalides :', e);
    }

    console.log('Utilisateur récupéré :', utilisateur);

    this.idEtudiant = Number(
      utilisateur.idEtudiant || utilisateur.id || 0
    );

    console.log('ID étudiant récupéré :', this.idEtudiant);

    // 2. Récupérer l'identifiant du trajet
    const idTrajet = Number(
      this.route.snapshot.paramMap.get('idTrajet')
    );

    // 3. Récupérer le trajet transmis par la page de recherche
    const navigation = this.router.getCurrentNavigation();

    this.trajet =
      navigation?.extras.state?.['trajet'] ||
      history.state?.trajet ||
      null;

    // 4. Recharger le trajet si nécessaire
    if (!this.trajet ||
        Number(this.trajet.idTrajet) !== idTrajet) {
      this.chargerTrajet(idTrajet);
    }

    // 5. Charger les réservations de l'étudiant
    if (this.idEtudiant > 0) {
      this.chargerReservationExistante(idTrajet);
    } else {
      this.erreur =
        'Utilisateur non connecté. Veuillez vous reconnecter.';
    }
  }

  // =====================================
  // CHARGER LE TRAJET
  // =====================================

  chargerTrajet(idTrajet: number): void {

    this.chargement = true;

    this.trajetService.getTousLesTrajets().subscribe({

      next: (trajets: any[]) => {

        this.trajet = trajets.find(
          t => Number(t.idTrajet) === idTrajet
        ) || null;

        this.chargement = false;

        if (!this.trajet) {
          this.erreur = 'Trajet introuvable.';
        }

      },

      error: (erreur) => {

        console.error('Erreur chargement trajet :', erreur);

        this.chargement = false;
        this.erreur = 'Impossible de charger le trajet.';
      }

    });
  }

  // =====================================
  // CHARGER UNE RÉSERVATION EXISTANTE
  // =====================================

  chargerReservationExistante(idTrajet: number): void {

    this.trajetService
      .getReservationsEtudiant(this.idEtudiant)
      .subscribe({

        next: (reservations: any[]) => {

          this.reservation = reservations.find(
            r => Number(r.trajet?.idTrajet) === idTrajet
          ) || null;

          console.log(
            'Réservation existante :',
            this.reservation
          );

         if (this.reservation?.statut === 'ACCEPTEE') {
  this.verifierPaiement();
  this.afficherContact();
}
        },

        error: (erreur) => {

          console.error('Erreur réservations :', erreur);

          this.erreur =
            'Impossible de récupérer vos réservations.';
        }

      });
  }

  // =====================================
  // VÉRIFIER LE PAIEMENT
  // =====================================

  verifierPaiement(): void {

    if (!this.reservation) {
      return;
    }

    this.trajetService
      .getPaiementReservation(this.reservation.idReservation)
      .subscribe({

        next: (paiement: any) => {

          console.log('Paiement récupéré :', paiement);

          this.paiement = paiement;

          if (paiement?.statut === 'PAYE') {
            this.afficherContact();
          }

        },

        error: (erreur) => {

          console.log('Aucun paiement enregistré :', erreur);

          this.paiement = null;
        }

      });
  }

  // =====================================
  // ENVOYER UNE DEMANDE DE RÉSERVATION
  // =====================================

  reserver(): void {

    this.message = '';
    this.erreur = '';

    if (!this.idEtudiant || this.idEtudiant <= 0) {

      this.erreur = 'Veuillez vous connecter pour réserver.';

      console.error(
        'ID étudiant invalide :',
        this.idEtudiant
      );

      return;
    }

    if (!this.trajet) {

      this.erreur = 'Trajet introuvable.';
      return;
    }

    if (
      this.nombrePlaces < 1 ||
      this.nombrePlaces > this.trajet.placesDisponibles
    ) {

      this.erreur = 'Le nombre de places choisi est invalide.';
      return;
    }

    if (this.trajet.statut !== 'OUVERT') {

      this.erreur = 'Ce trajet n’est plus disponible.';
      return;
    }

    console.log('Envoi de la réservation :');
    console.log('ID trajet :', this.trajet.idTrajet);
    console.log('ID étudiant :', this.idEtudiant);
    console.log('Nombre de places :', this.nombrePlaces);

    this.chargement = true;

    this.trajetService.reserverTrajet(
      this.trajet.idTrajet,
      this.idEtudiant,
      this.nombrePlaces
    ).subscribe({

      next: (resultat: any) => {

        console.log(
          'Réservation enregistrée :',
          resultat
        );

        this.reservation = resultat;

        this.message =
          'Votre demande a été envoyée au covoitureur.';

        this.chargement = false;

      },

      error: (erreur) => {

        console.error(
          'Erreur réservation :',
          erreur
        );

        this.erreur =
          erreur.error?.message ||
          erreur.error ||
          'Impossible d’effectuer la réservation.';

        this.chargement = false;

      }

    });
  }

  // =====================================
  // ACTUALISER LE STATUT
  // =====================================

  actualiserReservation(): void {

    if (!this.idEtudiant || !this.reservation) {
      return;
    }

    this.trajetService
      .getReservationsEtudiant(this.idEtudiant)
      .subscribe({

        next: (reservations: any[]) => {

          this.reservation = reservations.find(
            r =>
              Number(r.idReservation) ===
              Number(this.reservation.idReservation)
          ) || null;

          if (this.reservation?.statut === 'ACCEPTEE') {

            this.message =
              'Votre réservation est acceptée. Vous pouvez payer.';

            this.verifierPaiement();
this.afficherContact();
          }

          if (this.reservation?.statut === 'REFUSEE') {

            this.message =
              'Votre demande a été refusée par le covoitureur.';
          }

        },

        error: (erreur) => {

          console.error(erreur);

          this.erreur =
            'Impossible d’actualiser la réservation.';
        }

      });
  }

  // =====================================
  // EFFECTUER LE PAIEMENT
  // =====================================

  payer(): void {

    if (!this.reservation) {
      this.erreur = 'Aucune réservation à payer.';
      return;
    }

    if (this.reservation.statut !== 'ACCEPTEE') {
      this.erreur =
        'Votre réservation doit être acceptée avant le paiement.';
      return;
    }

    this.erreur = '';
    this.message = '';

    this.chargement = true;

    this.trajetService
      .payerReservation(this.reservation.idReservation)
      .subscribe({

        next: (paiement: any) => {

          console.log('Résultat du paiement :', paiement);

          this.paiement = paiement;

          this.chargement = false;

          if (paiement?.statut === 'PAYE') {

            this.message =
              'Paiement effectué avec succès !';

            this.afficherContact();

          } else {

            this.erreur =
              'Le paiement n’a pas été confirmé.';
          }

        },

        error: (erreur) => {

          console.error('Erreur paiement :', erreur);

          this.chargement = false;

          this.erreur =
            erreur.error?.message ||
            erreur.error ||
            'Une erreur est survenue pendant le paiement.';

        }

      });
  }

  // =====================================
  // AFFICHER LE CONTACT DU COVOITUREUR
  // =====================================

  afficherContact(): void {

    if (!this.reservation) {
      return;
    }

    this.trajetService
      .getContactCovoitureur(this.reservation.idReservation)
      .subscribe({

        next: (contact: any) => {

          console.log('Contact covoitureur :', contact);

          this.contact = contact;

        },

        error: (erreur) => {

          console.error('Erreur contact :', erreur);

          this.erreur =
            'Le contact est momentanément indisponible.';
        }

      });
  }

  // =====================================
  // CALCUL DU MONTANT TOTAL
  // =====================================

  get montantTotal(): number {

    return (
      Number(this.trajet?.prix || 0) *
      this.nombrePlaces
    );
  }

  // =====================================
  // RETOUR À LA RECHERCHE
  // =====================================

  retourRecherche(): void {

    this.router.navigate(['/rechercher-trajet']);
  }

}
