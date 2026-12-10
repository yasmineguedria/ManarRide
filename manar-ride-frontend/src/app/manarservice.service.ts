import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface NotificationDTO {
  idNotification: number;
  contenu: string;
  type: string;
  dateCreation: string;
  lue: boolean;
  expediteurId?: number;
  idMessage?: number;
}

export interface MessageDTO {
  idMessage: number;
  expediteurId: number;
  destinataireId: number;
  contenu: string;
  dateEnvoi: string;
  lu: boolean;
}
@Injectable({
  providedIn: 'root'
})

export class ManarserviceService {

 
  private url = 'http://localhost:8080/api/manar-ride';

  constructor(private http: HttpClient) {}

  connexion(data: any) {
    return this.http.post<any>(
      this.url + '/auth/connexion',
      data
    );
  }

  inscription(data: any) {
    return this.http.post(
      this.url + '/auth/inscription',
      data,
      { responseType: 'text' }
    );
  }
  // Consulter tous les étudiants
// Consulter tous les étudiants
getTousLesEtudiants() {
  return this.http.get<any[]>(this.url + '/etudiants');
}

// Modifier un étudiant
modifierEtudiant(id: number, etudiant: any) {
  return this.http.put(
    `${this.url}/etudiants/${id}`,
    etudiant
  );
}

// Supprimer un étudiant
supprimerEtudiant(id: number) {
  return this.http.delete(
    `${this.url}/etudiants/${id}`,
    { responseType: 'text' }
  );
}

// Accepter ou refuser une inscription
traiterInscription(id: number, accepter: boolean) {
  return this.http.put(
    `${this.url}/admin/inscriptions/${id}/traiter`,
    null,
    {
      params: { accepter }
    }
  );
}
  rechercherTrajets(depart: string, destination: string, date: string) {
    return this.http.get<any[]>(this.url + '/trajets/rechercher', {
      params: {
        depart: depart,
        destination: destination,
        date: date
      }
    });
  }
  // Récupérer les véhicules de l'étudiant
getVehicules(idEtudiant: number) {
  return this.http.get<any[]>(
    `${this.url}/etudiants/${idEtudiant}/vehicules`
  );
}

// Ajouter un trajet
ajouterTrajet(idEtudiant: number, idVehicule: number, trajet: any) {
  return this.http.post(
    `${this.url}/etudiants/${idEtudiant}/vehicules/${idVehicule}/trajets`,
    trajet
  );
}
getMesReservations(idEtudiant: number) {
  return this.http.get<any[]>(
    `${this.url}/etudiants/${idEtudiant}/reservations`
  );
}
getTousLesTrajets() {
  return this.http.get<any[]>(`${this.url}/trajets`);
}
// Réserver un trajet
reserverTrajet(
  idTrajet: number,
  idEtudiant: number,
  nombrePlaces: number
) {
  return this.http.post<any>(
    `${this.url}/trajets/${idTrajet}/reservations`,
    null,
    {
      params: {
        idEtudiant: idEtudiant,
        nombrePlaces: nombrePlaces
      }
    }
  );
}

// Récupérer les réservations d'un étudiant
getReservationsEtudiant(idEtudiant: number) {
  return this.http.get<any[]>(
    `${this.url}/etudiants/${idEtudiant}/reservations`
  );
}

// Payer une réservation
payerReservation(idReservation: number) {
  return this.http.post<any>(
    `${this.url}/reservations/${idReservation}/payer`,
    {}
  );
}

// Récupérer le contact du covoitureur
getContactCovoitureur(idReservation: number) {
  return this.http.get<any>(
    `${this.url}/reservations/${idReservation}/contact`
  );
}
getPaiementReservation(idReservation: number) {
  return this.http.get<any>(
    `${this.url}/reservations/${idReservation}/paiement`
  );
}

// Consulter les demandes reçues par le covoitureur
getDemandesRecues(idEtudiant: number) {
  return this.http.get<any[]>(
    `${this.url}/etudiants/${idEtudiant}/demandes-recues`
  );
}

// Accepter ou refuser une demande
traiterReservation(idReservation: number, accepter: boolean) {
  return this.http.put<any>(
    `${this.url}/reservations/${idReservation}/traiter`,
    null,
    {
      params: {
        accepter: accepter
      }
    }
  );
}
  // ============================
  // NOTIFICATIONS
  // ============================

  // Récupérer les notifications d'un étudiant
  getNotifications(idEtudiant: number): Observable<NotificationDTO[]> {
    return this.http.get<NotificationDTO[]>(
      `${this.url}/notifications/${idEtudiant}`
    );
  }

  // Marquer une notification comme lue
marquerNotificationLue(idNotification: number) {
  return this.http.put(
    `${this.url}/notifications/${idNotification}/lue`,
    {},
    { responseType: 'text' }
  );
}

  // ============================
  // MESSAGERIE
  // ============================

  // Envoyer un message
  envoyerMessage(
    expediteurId: number,
    destinataireId: number,
    contenu: string
  ): Observable<MessageDTO> {
    return this.http.post<MessageDTO>(
      `${this.url}/messages`,
      {
        expediteurId,
        destinataireId,
        contenu
      }
    );
  }

  // Consulter une conversation entre deux étudiants
  getConversation(
    id1: number,
    id2: number
  ): Observable<MessageDTO[]> {
    return this.http.get<MessageDTO[]>(
      `${this.url}/messages/conversation`,
      {
        params: {
          id1: id1.toString(),
          id2: id2.toString()
        }
      }
    );
  }
 
 
}

