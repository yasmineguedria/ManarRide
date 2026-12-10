
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ManarserviceService } from '../manarservice.service';

@Component({
  selector: 'app-demandes-recues',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './demandes-recues.component.html',
  styleUrls: ['./demandes-recues.component.css']
})
export class DemandesRecuesComponent implements OnInit {

  demandes: any[] = [];
  idEtudiant!: number;

  chargement = false;
  message = '';
  erreur = '';

  constructor(
    private service: ManarserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const utilisateur = localStorage.getItem('etudiant');

    if (!utilisateur) {
      this.erreur = 'Veuillez vous connecter.';
      return;
    }

    const etudiant = JSON.parse(utilisateur);
    this.idEtudiant = Number(etudiant.idEtudiant);

    if (!this.idEtudiant) {
      this.erreur = 'Identifiant étudiant introuvable.';
      return;
    }

    this.chargerDemandes();
  }

  chargerDemandes(): void {
    this.chargement = true;
    this.erreur = '';

    this.service.getDemandesRecues(this.idEtudiant).subscribe({
      next: (data) => {
        this.demandes = data;
        this.chargement = false;
      },
      error: (err) => {
        console.error(err);
        this.erreur = 'Impossible de charger les demandes reçues.';
        this.chargement = false;
      }
    });
  }

  traiterDemande(idReservation: number, accepter: boolean): void {

    const confirmation = accepter
      ? 'Voulez-vous accepter cette demande ?'
      : 'Voulez-vous refuser cette demande ?';

    if (!window.confirm(confirmation)) {
      return;
    }

    this.service.traiterReservation(idReservation, accepter).subscribe({
      next: () => {
        this.message = accepter
          ? 'Demande acceptée avec succès.'
          : 'Demande refusée avec succès.';

        this.chargerDemandes();
      },
      error: (err) => {
        console.error(err);
        this.erreur = err.error || 'Une erreur est survenue.';
      }
    });
  }

  // Contacter le passager qui a effectué la réservation
  contacterPassager(demande: any): void {

    const idPassager = Number(demande.etudiant?.idEtudiant);

    if (!idPassager) {
      this.erreur = 'Impossible de trouver le passager.';
      return;
    }

    if (idPassager === this.idEtudiant) {
      this.erreur = 'Vous ne pouvez pas vous contacter vous-même.';
      return;
    }

    this.router.navigate(['/conversation'], {
      queryParams: {
        idAutreEtudiant: idPassager
      }
    });
  }
}
