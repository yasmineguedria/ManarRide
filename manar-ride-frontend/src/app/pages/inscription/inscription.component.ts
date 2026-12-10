import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ManarserviceService } from '../../manarservice.service';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css'
})
export class InscriptionComponent {

  etudiant = {
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    telephone: ''
  };

  confirmationMotDePasse = '';

  chargement = false;
  erreur = '';
  succes = false;

  constructor(
    private insService: ManarserviceService,
    private router: Router
  ) {}

  inscrire() {

    this.erreur = '';
    this.succes = false;

    // Vérifier les mots de passe
    if (this.etudiant.motDePasse !== this.confirmationMotDePasse) {
      this.erreur = 'Les deux mots de passe ne correspondent pas.';
      return;
    }

    if (this.etudiant.motDePasse.length < 6) {
      this.erreur = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }

    this.chargement = true;

    this.insService.inscription(this.etudiant).subscribe({

      next: (response: any) => {

        this.chargement = false;
        this.succes = true;

        // Réinitialiser le formulaire
        this.etudiant = {
          nom: '',
          prenom: '',
          email: '',
          motDePasse: '',
          telephone: ''
        };

        this.confirmationMotDePasse = '';
      },

      error: (error) => {

        this.chargement = false;

        this.erreur =
          error.error || "Une erreur est survenue lors de l'inscription.";
      }

    });
  }
}