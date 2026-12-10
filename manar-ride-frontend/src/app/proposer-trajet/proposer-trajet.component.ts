
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ManarserviceService } from '../manarservice.service';

@Component({
  selector: 'app-proposer-trajet',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proposer-trajet.component.html',
  styleUrl: './proposer-trajet.component.css'
})
export class ProposerTrajetComponent implements OnInit {

  idEtudiant = 0;

  vehicules: any[] = [];
  idVehicule = 0;

  villeDepart = '';
  adresseDepart = '';
  destination = '';
  dateTrajet = '';
  heureDepart = '';
  placesTotales = 1;
  prix = 0;
  description = '';

  dateMin = new Date().toISOString().split('T')[0];

  message = '';
  succes = false;
  chargement = false;

  constructor(
    private trajetService: ManarserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {

    // Récupérer l'étudiant connecté
    const donnees = localStorage.getItem('etudiant');

    if (!donnees) {
      this.router.navigate(['/connexion']);
      return;
    }

    const etudiant = JSON.parse(donnees);
    this.idEtudiant = etudiant.idEtudiant;

    // Récupérer les véhicules de cet étudiant
    this.trajetService.getVehicules(this.idEtudiant).subscribe({

      next: (resultat) => {
        this.vehicules = resultat;
      },

      error: (erreur) => {
        console.log(erreur);
        this.message = 'Impossible de récupérer vos véhicules.';
      }

    });
  }

  proposer(): void {

    this.message = '';
    this.succes = false;

    // Vérifier les champs
    if (
      !this.idVehicule ||
      !this.villeDepart ||
      !this.adresseDepart ||
      !this.destination ||
      !this.dateTrajet ||
      !this.heureDepart ||
      this.placesTotales < 1 ||
      this.prix < 0
    ) {
      this.message = 'Veuillez remplir correctement tous les champs.';
      return;
    }

    if (this.villeDepart.trim().toLowerCase() ===
        this.destination.trim().toLowerCase()) {
      this.message = 'La ville de départ et la destination doivent être différentes.';
      return;
    }

    if (this.dateTrajet < this.dateMin) {
      this.message = 'La date du trajet doit être aujourd’hui ou dans le futur.';
      return;
    }

    // Préparer les données du trajet
    const trajet = {
      villeDepart: this.villeDepart,
      adresseDepart: this.adresseDepart,
      destination: this.destination,
      dateTrajet: this.dateTrajet,
      heureDepart: this.heureDepart,
      placesTotales: this.placesTotales,
      placesDisponibles: this.placesTotales,
      prix: this.prix,
      description: this.description
    };

    this.chargement = true;

    // Envoyer le trajet au backend
    this.trajetService.ajouterTrajet(
      this.idEtudiant,
      this.idVehicule,
      trajet
    ).subscribe({

      next: () => {
        this.chargement = false;
        this.succes = true;
        this.message = 'Votre trajet a été proposé avec succès !';
      },

      error: (erreur) => {
        console.log(erreur);
        this.chargement = false;
        this.message = 'Erreur lors de la création du trajet.';
      }

    });
  }
}
