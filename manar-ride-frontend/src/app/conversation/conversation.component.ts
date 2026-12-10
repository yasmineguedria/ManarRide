
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subscription, interval } from 'rxjs';
import { ManarserviceService, MessageDTO } from '../manarservice.service';


@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conversation.component.html',
  styleUrls: ['./conversation.component.css']
})
export class ConversationComponent implements OnInit, OnDestroy {

  messages: MessageDTO[] = [];
  nouveauMessage = '';

  idEtudiant = 0;
  idAutreEtudiant = 0;
  idReservation = 0;

  private abonnement?: Subscription;

  constructor(
    private service: ManarserviceService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    const etudiant = JSON.parse(
      localStorage.getItem('etudiant') || '{}'
    );

    this.idEtudiant = Number(etudiant.idEtudiant);

    this.route.queryParamMap.subscribe(params => {

      this.idAutreEtudiant =
        Number(params.get('idAutreEtudiant'));

      this.idReservation =
        Number(params.get('idReservation'));

      if (
        this.idEtudiant &&
        this.idAutreEtudiant &&
        this.idEtudiant !== this.idAutreEtudiant
      ) {
        this.chargerMessages();

        this.abonnement?.unsubscribe();

        this.abonnement = interval(5000).subscribe(() => {
          this.chargerMessages();
        });
      }
    });
  }

  chargerMessages(): void {

    this.service.getConversation(
      this.idEtudiant,
      this.idAutreEtudiant
    ).subscribe({
      next: (data) => {
        this.messages = data || [];
      },
      error: (err) => {
        console.error('Erreur chargement conversation :', err);
      }
    });
  }

  envoyer(): void {

    const contenu = this.nouveauMessage.trim();

    if (!contenu || !this.idAutreEtudiant) {
      return;
    }

    this.service.envoyerMessage(
      this.idEtudiant,
      this.idAutreEtudiant,
      contenu
    ).subscribe({
      next: () => {
        this.nouveauMessage = '';
        this.chargerMessages();
      },
      error: (err) => {
        console.error('Erreur envoi message :', err);
      }
    });
  }

  estMonMessage(message: MessageDTO): boolean {
    return message.expediteurId === this.idEtudiant;
  }

  ngOnDestroy(): void {
    this.abonnement?.unsubscribe();
  }
}
