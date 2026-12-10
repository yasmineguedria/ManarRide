import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const donnees = localStorage.getItem('etudiant');

  if (donnees) {
    try {
      const etudiant = JSON.parse(donnees);

      if (etudiant && etudiant.idEtudiant) {
        return true;
      }
    } catch (error) {
      console.error('Données étudiant invalides');
    }
  }

  return router.createUrlTree(['/connexion']);
};