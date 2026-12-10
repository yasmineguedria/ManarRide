
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-mes-trajets',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mes-trajets.component.html',
  styleUrl: './mes-trajets.component.css'
})
export class MesTrajetsComponent implements OnInit {

  private apiUrl = 'http://localhost:8080/api/manar-ride';

  trajets: any[] = [];
  idEtudiant!: number;

  chargement = true;
  message = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const etudiant = JSON.parse(
      localStorage.getItem('etudiant') || '{}'
    );

    this.idEtudiant = etudiant.idEtudiant;

    if (!this.idEtudiant) {
      this.message = 'Utilisateur non connecté.';
      this.chargement = false;
      return;
    }

    this.chargerMesTrajets();
  }

  chargerMesTrajets(): void {
    this.chargement = true;

    this.http.get<any[]>(
      `${this.apiUrl}/etudiants/${this.idEtudiant}/trajets`
    ).subscribe({
      next: (data) => {
        this.trajets = data;
        this.chargement = false;
      },
      error: () => {
        this.message = 'Impossible de charger vos trajets.';
        this.chargement = false;
      }
    });
  }

  supprimerTrajet(idTrajet: number): void {

    const confirmation = confirm(
      'Voulez-vous vraiment supprimer ce trajet ?'
    );

    if (!confirmation) {
      return;
    }

    this.http.delete(
      `${this.apiUrl}/trajets/${idTrajet}?idEtudiant=${this.idEtudiant}`,
      { responseType: 'text' }
    ).subscribe({
      next: (response) => {
        alert(response);
        this.trajets = this.trajets.filter(
          trajet => trajet.idTrajet !== idTrajet
        );
      },
      error: (err) => {
        alert(err.error || 'Erreur lors de la suppression.');
      }
    });
  }
}
