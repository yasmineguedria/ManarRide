
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription, interval } from 'rxjs';
import { ManarserviceService, NotificationDTO } from '../manarservice.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit, OnDestroy {

  notifications: NotificationDTO[] = [];
  nombreNonLues = 0;
  afficherNotifications = false;

  private abonnement?: Subscription;

  constructor(
    private service: ManarserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.chargerNotifications();

    // Actualisation automatique toutes les 10 secondes
    this.abonnement = interval(10000).subscribe(() => {
      this.chargerNotifications();
    });
  }

  // Charger les notifications

chargerNotifications(): void {
  const utilisateur = JSON.parse(
    localStorage.getItem('etudiant') || '{}'
  );

  const idEtudiant = Number(utilisateur.idEtudiant);

  if (!idEtudiant) {
    console.error('Identifiant étudiant introuvable');
    return;
  }

  this.service.getNotifications(idEtudiant).subscribe({
    next: (data) => {

      // Vérifier les données reçues du backend
      console.log('Notifications reçues :', data);
      console.table(data);

      this.notifications = data;
      this.nombreNonLues = data.filter(n => !n.lue).length;
    },

    error: (err) => {
      console.error(
        'Erreur lors du chargement des notifications',
        err
      );
    }
  });
}

  // Afficher ou cacher le panneau des notifications
  ouvrirNotifications(): void {
    this.afficherNotifications = !this.afficherNotifications;

    if (this.afficherNotifications) {
      this.chargerNotifications();
    }
  }

  // Marquer une notification comme lue
  marquerCommeLue(notification: NotificationDTO): void {
    if (notification.lue) {
      return;
    }

    this.service.marquerNotificationLue(
      notification.idNotification
    ).subscribe({
      next: () => {
        notification.lue = true;
        this.nombreNonLues = this.notifications.filter(n => !n.lue).length;
      },
      error: (err) => {
        console.error('Erreur lors du marquage :', err);
      }
    });
  }

  // Cliquer sur une notification
 ouvrirNotification(notification: NotificationDTO): void {

  console.log('NOTIFICATION CLIQUÉE :', notification);
  console.log('Expéditeur :', notification.expediteurId);
  console.log('Message :', notification.idMessage);

  if (
    notification.expediteurId == null ||
    notification.idMessage == null
  ) {
    alert('Les identifiants sont absents de cette notification.');
    return;
  }

  this.service.marquerNotificationLue(
    notification.idNotification
  ).subscribe({
    next: () => {
      notification.lue = true;

      this.router.navigate(['/conversation'], {
        queryParams: {
          idAutreEtudiant: notification.expediteurId,
          idMessage: notification.idMessage
        }
      });
    },
    error: err => console.error('Erreur :', err)
  });
}

  ngOnDestroy(): void {
    this.abonnement?.unsubscribe();
  }
  
}
