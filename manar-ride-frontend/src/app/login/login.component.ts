
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ManarserviceService } from '../manarservice.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class Login {

  email = '';
  motDePasse = '';
  message = '';

  constructor(
    private authService: ManarserviceService,
    private router: Router
  ) {}

 connexion() {

  const data = {
    email: this.email,
    motDePasse: this.motDePasse
  };

  this.authService.connexion(data).subscribe({

    next: (response: any) => {

      console.log('Réponse du backend :', response);
      console.log('Rôle reçu :', response.role);

      localStorage.setItem('etudiant', JSON.stringify(response));

      const role = response.role?.toString().trim().toUpperCase();

      if (role === 'ADMIN') {
        this.router.navigate(['/admin']);
      }
      else if (role === 'ETUDIANT') {
        this.router.navigate(['/accueil']);
      }
      else {
        this.message = 'Rôle utilisateur non reconnu : ' + role;
      }
    },

    error: (error) => {
      console.log('Erreur backend :', error);

      this.message = error.error?.message ||
                     error.error ||
                     'Email ou mot de passe incorrect !';
    }

  });
}}