
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ManarserviceService } from '../../manarservice.service';

@Component({
  selector: 'app-gestion-etudiants',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-etudiants.component.html',
  styleUrl: './gestion-etudiants.component.css'
})
export class GestionEtudiantsComponent implements OnInit {

  etudiants: any[] = [];

  etudiantSelectionne: any = null;

  message = '';
  erreur = '';
  chargement = false;

  constructor(
    private gestionetudiantService: ManarserviceService
  ) {}

  ngOnInit(): void {
    this.chargerEtudiants();
  }

  // Charger tous les étudiants
  chargerEtudiants(): void {

    this.chargement = true;

    this. gestionetudiantService.getTousLesEtudiants().subscribe({
      next: (data) => {
        this.etudiants = data;
        this.chargement = false;
      },
      error: (error) => {
        console.error(error);
        this.erreur = 'Erreur lors du chargement des étudiants.';
        this.chargement = false;
      }
    });
  }

  // Ouvrir le formulaire de modification
  modifier(etudiant: any): void {

    this.etudiantSelectionne = { ...etudiant };

    this.message = '';
    this.erreur = '';
  }

  // Enregistrer les modifications
  enregistrerModification(): void {

    if (!this.etudiantSelectionne) {
      return;
    }

    const id = this.etudiantSelectionne.idEtudiant;

    this. gestionetudiantService.modifierEtudiant(
      id,
      this.etudiantSelectionne
    ).subscribe({

      next: () => {
        this.message = 'Étudiant modifié avec succès.';
        this.etudiantSelectionne = null;
        this.chargerEtudiants();
      },

      error: (error) => {
        console.error(error);
        this.erreur =
          error.error?.message ||
          error.error ||
          'Erreur lors de la modification.';
      }

    });
  }

  // Annuler la modification
  annulerModification(): void {
    this.etudiantSelectionne = null;
  }

  // Supprimer un étudiant
  supprimer(id: number): void {

    if (!confirm('Voulez-vous vraiment supprimer cet étudiant ?')) {
      return;
    }

    this. gestionetudiantService.supprimerEtudiant(id).subscribe({

      next: () => {
        this.message = 'Étudiant supprimé avec succès.';
        this.chargerEtudiants();
      },

      error: (error) => {
        console.error(error);
        this.erreur = 'Erreur lors de la suppression.';
      }

    });
  }

  // Accepter ou refuser un compte
  traiterInscription(id: number, accepter: boolean): void {

    const confirmation = accepter
      ? 'Voulez-vous accepter ce compte ?'
      : 'Voulez-vous refuser ce compte ?';

    if (!confirm(confirmation)) {
      return;
    }

    this. gestionetudiantService.traiterInscription(id, accepter).subscribe({

      next: () => {
        this.message = accepter
          ? 'Compte accepté avec succès.'
          : 'Compte refusé avec succès.';

        this.chargerEtudiants();
      },

      error: (error) => {
        console.error(error);
        this.erreur =
          error.error?.message ||
          error.error ||
          'Erreur lors du traitement du compte.';
      }

    });
  }
}
