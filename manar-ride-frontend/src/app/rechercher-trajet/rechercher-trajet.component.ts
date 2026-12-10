
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ManarserviceService } from '../manarservice.service';

@Component({
  selector: 'app-rechercher-trajet',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './rechercher-trajet.component.html',
  styleUrl: './rechercher-trajet.component.css'
})
export class RechercherTrajet {

  depart = '';
  destination = '';
  date = '';

  trajets: any[] = [];

  chargement = false;
  message = '';
// Tous les covoiturages
tousLesTrajets: any[] = [];
dateFiltre = '';
chargementTous = false;
messageTous = '';
afficherTous = true;
  constructor(private trajetService: ManarserviceService,  private router: Router
) {}

 rechercher(): void {

  this.message = '';
  this.trajets = [];

  if (!this.depart || !this.destination || !this.date) {
    this.message = 'Veuillez remplir tous les champs.';
    return;
  }

  if (this.depart.trim().toLowerCase() ===
      this.destination.trim().toLowerCase()) {
    this.message = 'Le départ et la destination doivent être différents.';
    return;
  }

  // Masquer tous les covoiturages
  this.afficherTous = false;

  this.chargement = true;

  this.trajetService.rechercherTrajets(
    this.depart,
    this.destination,
    this.date
  ).subscribe({

    next: (resultat) => {
      this.trajets = resultat;
      this.chargement = false;

      if (this.trajets.length === 0) {
        this.message = 'Aucun trajet trouvé pour cette recherche.';
      }
    },

    error: (erreur) => {
      console.log(erreur);
      this.chargement = false;
      this.message = 'Une erreur est survenue. Vérifiez le serveur.';
    }

  });
}
  effacer(): void {
  this.depart = '';
  this.destination = '';
  this.date = '';

  this.trajets = [];
  this.message = '';

  // Réafficher tous les covoiturages
  this.afficherTous = true;
}
 ngOnInit(): void {

  this.chargerTousLesTrajets();

  const utilisateur = JSON.parse(
    sessionStorage.getItem('user') || '{}'
  );

  this.idEtudiant = utilisateur.idEtudiant || utilisateur.id;

  if (this.idEtudiant) {
    this.chargerMesReservations();
  }
}
// Charger tous les trajets depuis Spring Boot
chargerTousLesTrajets(): void {
  this.chargementTous = true;
  this.messageTous = '';

  this.trajetService.getTousLesTrajets().subscribe({
    next: (resultat) => {
      this.tousLesTrajets = resultat;
      this.chargementTous = false;

      if (resultat.length === 0) {
        this.messageTous = 'Aucun covoiturage enregistré pour le moment.';
      }
    },
    error: (erreur) => {
      console.error(erreur);
      this.chargementTous = false;
      this.messageTous = 'Impossible de charger les covoiturages.';
    }
  });
}

// Filtrer les trajets par date
get trajetsFiltres(): any[] {
  if (!this.dateFiltre) {
    return this.tousLesTrajets;
  }

  return this.tousLesTrajets.filter(
    trajet => trajet.dateTrajet === this.dateFiltre
  );
}

// Effacer le filtre de date
effacerFiltreDate(): void {
  this.dateFiltre = '';
}

// Identifiant de l'étudiant connecté
idEtudiant: number = 0;

// Nombre de places choisi pour chaque trajet
placesParTrajet: { [id: number]: number } = {};

// Réservations de l'étudiant
mesReservations: any[] = [];

// Contacts accessibles après paiement
contactsParReservation: { [id: number]: any } = {};

// Messages
messageReservation: string = '';
messagePaiement: string = '';


reserver(trajet: any): void {

  const nombrePlaces = this.placesParTrajet[trajet.idTrajet] || 1;

  if (!this.idEtudiant) {
    this.messageReservation = "Vous devez vous connecter pour réserver.";
    return;
  }

  if (nombrePlaces < 1 || nombrePlaces > trajet.placesDisponibles) {
    this.messageReservation = "Nombre de places invalide.";
    return;
  }

  this.trajetService.reserverTrajet(
    trajet.idTrajet,
    this.idEtudiant,
    nombrePlaces
  ).subscribe({

    next: () => {
      this.messageReservation =
        "Votre demande de réservation a été envoyée au covoitureur.";

      this.chargerMesReservations();
    },

    error: (erreur) => {
      this.messageReservation =
        erreur.error?.message || "Erreur lors de la réservation.";
    }

  });
}chargerMesReservations(): void {

  this.trajetService.getReservationsEtudiant(this.idEtudiant)
    .subscribe({

      next: (reservations: any[]) => {
        this.mesReservations = reservations;
      },

      error: (erreur) => {
        console.error("Erreur chargement réservations", erreur);
      }

    });
}payer(idReservation: number): void {

  this.trajetService.payerReservation(idReservation)
    .subscribe({

      next: (paiement: any) => {

        this.messagePaiement = "Paiement effectué avec succès !";

        // Afficher le contact après le paiement
        this.afficherContact(idReservation);

        // Actualiser les réservations
        this.chargerMesReservations();
      },

      error: (erreur) => {
        this.messagePaiement =
          erreur.error?.message || "Erreur lors du paiement.";
      }

    });
}afficherContact(idReservation: number): void {

  this.trajetService.getContactCovoitureur(idReservation)
    .subscribe({

      next: (contact: any) => {
        this.contactsParReservation[idReservation] = contact;
      },

      error: (erreur) => {
        console.error("Erreur récupération contact", erreur);
      }

    });
} actualiserReservations(): void {
  this.chargerMesReservations();
}ouvrirReservation(trajet: any): void {
  this.router.navigate(
    ['/reservation-trajet', trajet.idTrajet],
    {
      state: { trajet: trajet }
    }
  );
}}