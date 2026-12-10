import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NotificationComponent } from '../notification/notification.component';
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule, RouterLink, NotificationComponent],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css'
})
export class AccueilComponent implements OnInit {

  etudiant: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const donnees = localStorage.getItem('etudiant');

    if (donnees) {
      this.etudiant = JSON.parse(donnees);
    } else {
      this.router.navigate(['/connexion']);
    }
  }

  deconnexion(): void {
    localStorage.removeItem('etudiant');
    this.router.navigate(['/connexion']);
  }
  contacterCovoitureur(reservation: any): void {

  const idCovoitureur =
    reservation.trajet.etudiant.idEtudiant;

  this.router.navigate(['/conversation'], {
    queryParams: {
      idAutreEtudiant: idCovoitureur,
      idReservation: reservation.idReservation
    }
  });
}
}