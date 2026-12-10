import { Routes } from '@angular/router';

import { Login } from './login/login.component';
import { AccueilComponent } from './accueil/accueil.component';
import { RechercherTrajet } from './rechercher-trajet/rechercher-trajet.component';
import { ProposerTrajetComponent } from './proposer-trajet/proposer-trajet.component';
import { MesReservationsComponent } from './mes-reservations/mes-reservations.component';
import { InscriptionComponent } from './pages/inscription/inscription.component';
import { GestionEtudiantsComponent } from './admin/gestion-etudiants/gestion-etudiants.component';
import { ReservationTrajetComponent } from './reservation-trajet/reservation-trajet.component';
import { DemandesRecuesComponent } from './demandes-recues/demandes-recues.component';
import { MesTrajetsComponent } from './mes-trajets/mes-trajets.component';
import { ConversationComponent } from './conversation/conversation.component';

export const routes: Routes = [

  { path: 'connexion', component: Login },

  { path: 'accueil', component: AccueilComponent },

  { path: 'rechercher-trajet', component: RechercherTrajet },
  { path: 'proposer-trajet', component: ProposerTrajetComponent },
  { path: 'mes-reservations', component: MesReservationsComponent },
  {
  path: 'demandes-recues',
  component: DemandesRecuesComponent
},

  { path: '', redirectTo: 'connexion', pathMatch: 'full' },
  {
  path: 'inscription',

  component: InscriptionComponent
},

  {
    path: 'admin',
    component: GestionEtudiantsComponent
  },
  {
  path: 'reservation-trajet/:idTrajet',
  component: ReservationTrajetComponent
},
{
  path: 'mes-trajets',
  component: MesTrajetsComponent
},
{
  path: 'conversation',
  component: ConversationComponent
},

  { path: '**', redirectTo: 'connexion' }

];