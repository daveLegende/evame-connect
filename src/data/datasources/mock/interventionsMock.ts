// src/data/mock/mockInterventions.ts

import { Intervention } from '@/domain/models/Intervention';
import { getTechnicienById } from './technicienMock';

// Fonction utilitaire pour remplacer les technicienId par des objets complets
const enrichirIntervention = (data: any): Intervention => {
  const technicien = data.technicienId ? getTechnicienById(data.technicienId) : undefined;
  
  // Créer une copie sans les champs technicienId et technicienNom
  const { technicienId, technicienNom, ...rest } = data;
  
  return {
    ...rest,
    technicien: technicien || undefined,
  };
};

export const MOCK_INTERVENTIONS: Intervention[] = [
  // Interventions du jour
  enrichirIntervention({ 
    id: 'i1', clientId: 'c1', clientNom: 'KOFFI Mensah', clientTel: '90112233',
    motoId: 'm1', motoModele: 'EVAME 125 CC', motoImmatriculation: 'TG-123-AB',
    probleme: 'Pneu avant à plat - crevaison', type: 'reparation', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-16', priorite: 'haute',
  }),
  enrichirIntervention({ 
    id: 'i2', clientId: 'c2', clientNom: 'AGBA Kossi', clientTel: '91223344',
    motoId: 'm2', motoModele: 'EVAME 150 Sport', motoImmatriculation: 'TG-456-CD',
    probleme: 'Freins défectueux - plaquettes usées', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-16', dateFinPrevue: '2026-06-16', 
    technicienId: '2', // Sera remplacé par l'objet complet
    commentaire: 'Plaquettes commandées - arrivage prévu demain', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i3', clientId: 'c3', clientNom: 'LAWSON Adjoa', clientTel: '92334455',
    motoId: 'm3', motoModele: 'EVAME 100 City', motoImmatriculation: 'TG-789-EF',
    probleme: 'Révision 10 000 km', type: 'maintenance', statut: 'terminee', 
    date: '2026-06-15', dateFinPrevue: '2026-06-15', dateFinReelle: '2026-06-15',
    technicienId: '5',
    commentaire: 'Révision complète effectuée - huile changée, filtres nettoyés', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i4', clientId: 'c4', clientNom: 'DOSSOU Mawuli', clientTel: '93445566',
    motoId: 'm4', motoModele: 'EVAME 200 Pro', motoImmatriculation: 'TG-012-GH',
    probleme: 'Batterie déchargée - démarrage impossible', type: 'urgence', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-16', priorite: 'haute',
  }),
  
  // Interventions en cours / à venir
  enrichirIntervention({ 
    id: 'i5', clientId: 'c5', clientNom: 'AMEGBO Kafui', clientTel: '94556677',
    motoId: 'm5', motoModele: 'EVAME 125 Cargo', motoImmatriculation: 'TG-345-IJ',
    probleme: 'Embrayage qui patine', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-15', dateFinPrevue: '2026-06-17', 
    technicienId: '2',
    commentaire: 'Kit embrayage commandé - livraison prévue le 16/06', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i6', clientId: 'c6', clientNom: 'TOGBE Elikplim', clientTel: '95667788',
    motoId: 'm6', motoModele: 'EVAME 80 Junior', motoImmatriculation: 'TG-678-KL',
    probleme: 'Feu arrière ne fonctionne pas', type: 'reparation', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-17', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i7', clientId: 'c7', clientNom: 'AFAVI Séna', clientTel: '96778899',
    motoId: 'm7', motoModele: 'EVAME 125 CC', motoImmatriculation: 'TG-901-MN',
    probleme: 'Bruit anormal au niveau du moteur', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-14', dateFinPrevue: '2026-06-18', 
    technicienId: '5',
    commentaire: 'Diagnostic en cours - possible problème de segmentation', priorite: 'haute',
  }),
  enrichirIntervention({ 
    id: 'i8', clientId: 'c8', clientNom: 'NOUATIN Kokou', clientTel: '97889900',
    motoId: 'm8', motoModele: 'EVAME 150 Sport', motoImmatriculation: 'TG-234-OP',
    probleme: 'Révision 20 000 km', type: 'maintenance', statut: 'terminee', 
    date: '2026-06-12', dateFinPrevue: '2026-06-13', dateFinReelle: '2026-06-13',
    technicienId: '2',
    commentaire: 'Révision complète - courroie distribution changée', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i9', clientId: 'c9', clientNom: 'AGBEKO Yawa', clientTel: '90123456',
    motoId: 'm9', motoModele: 'EVAME 175 Touring', motoImmatriculation: 'TG-567-QR',
    probleme: 'Pneu arrière usé', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-15', dateFinPrevue: '2026-06-16', 
    technicienId: '5',
    commentaire: 'Pneu en stock - remplacement en cours', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i10', clientId: 'c10', clientNom: 'SOSSOU Dodzi', clientTel: '91234567',
    motoId: 'm10', motoModele: 'EVAME 100 City', motoImmatriculation: 'TG-890-ST',
    probleme: 'Liquide de frein qui fuit', type: 'urgence', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-16', priorite: 'haute',
  }),
  
  // Plus d'interventions
  enrichirIntervention({ 
    id: 'i11', clientId: 'c11', clientNom: 'AMETOWU Fafa', clientTel: '92345678',
    motoId: 'm11', motoModele: 'EVAME 125 Cargo', motoImmatriculation: 'TG-123-UV',
    probleme: 'Réservoir percé', type: 'reparation', statut: 'terminee', 
    date: '2026-06-10', dateFinPrevue: '2026-06-12', dateFinReelle: '2026-06-11',
    technicienId: '2',
    commentaire: 'Réservoir soudé - test d\'étanchéité OK', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i12', clientId: 'c12', clientNom: 'DEGBOE Komi', clientTel: '93456789',
    motoId: 'm12', motoModele: 'EVAME 125 Cargo', motoImmatriculation: 'TG-456-WX',
    probleme: 'Révision 5 000 km', type: 'maintenance', statut: 'terminee', 
    date: '2026-06-08', dateFinPrevue: '2026-06-09', dateFinReelle: '2026-06-09',
    technicienId: '5',
    commentaire: 'Révision effectuée - tout est en ordre', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i13', clientId: 'c13', clientNom: 'HOUNTON Akossiwa', clientTel: '94567890',
    motoId: 'm13', motoModele: 'EVAME 80 Junior', motoImmatriculation: 'TG-789-YZ',
    probleme: 'Selle abîmée', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-14', dateFinPrevue: '2026-06-18', 
    technicienId: '2',
    commentaire: 'Commande selle neuve - délai 3 jours', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i14', clientId: 'c14', clientNom: 'FIADJOE Elom', clientTel: '95678901',
    motoId: 'm14', motoModele: 'EVAME 250 Elite', motoImmatriculation: 'TG-012-AB',
    probleme: 'Problème d\'injection', type: 'reparation', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-19', priorite: 'haute',
  }),
  enrichirIntervention({ 
    id: 'i15', clientId: 'c15', clientNom: 'KUEVI Mawuena', clientTel: '96789012',
    motoId: 'm15', motoModele: 'EVAME 250 Elite', motoImmatriculation: 'TG-345-CD',
    probleme: 'Révision 15 000 km', type: 'maintenance', statut: 'en_traitement', 
    date: '2026-06-15', dateFinPrevue: '2026-06-17', 
    technicienId: '5',
    commentaire: 'En cours - bougies changées', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i16', clientId: 'c16', clientNom: 'AKAPO Selorm', clientTel: '97890123',
    motoId: 'm16', motoModele: 'EVAME 110 Eco', motoImmatriculation: 'TG-678-EF',
    probleme: 'Phare avant défectueux', type: 'reparation', statut: 'terminee', 
    date: '2026-06-07', dateFinPrevue: '2026-06-07', dateFinReelle: '2026-06-07',
    technicienId: '2',
    commentaire: 'Ampoule changée - OK', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i17', clientId: 'c17', clientNom: 'GAKPO Kofi', clientTel: '90234561',
    motoId: 'm17', motoModele: 'EVAME 110 Eco', motoImmatriculation: 'TG-901-GH',
    probleme: 'Fuite d\'huile moteur', type: 'urgence', statut: 'en_traitement', 
    date: '2026-06-15', dateFinPrevue: '2026-06-17', 
    technicienId: '6',
    commentaire: 'Joint de cache culbuteur à changer - pièce commandée', priorite: 'haute',
  }),
  enrichirIntervention({ 
    id: 'i18', clientId: 'c18', clientNom: 'AMEWODE Esinam', clientTel: '91345672',
    motoId: 'm18', motoModele: 'EVAME 135 Agri', motoImmatriculation: 'TG-234-IJ',
    probleme: 'Batterie faible', type: 'reparation', statut: 'terminee', 
    date: '2026-06-06', dateFinPrevue: '2026-06-06', dateFinReelle: '2026-06-06',
    technicienId: '2',
    commentaire: 'Batterie rechargée - test OK', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i19', clientId: 'c19', clientNom: 'AVOSEH Gameli', clientTel: '92456783',
    motoId: 'm19', motoModele: 'EVAME 135 Agri', motoImmatriculation: 'TG-567-KL',
    probleme: 'Révision 8 000 km', type: 'maintenance', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-18', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i20', clientId: 'c20', clientNom: 'DONKOR Tété', clientTel: '93567894',
    motoId: 'm20', motoModele: 'EVAME 175 Touring', motoImmatriculation: 'TG-890-MN',
    probleme: 'Câble d\'accélérateur grippé', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-13', dateFinPrevue: '2026-06-16', 
    technicienId: '6',
    commentaire: 'Câble démonté - en attente de la pièce de rechange', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i21', clientId: 'c21', clientNom: 'HLOMADOR Kwame', clientTel: '94678905',
    motoId: 'm21', motoModele: 'EVAME 125 CC', motoImmatriculation: 'TG-123-OP',
    probleme: 'Rétroviseur cassé', type: 'reparation', statut: 'terminee', 
    date: '2026-06-04', dateFinPrevue: '2026-06-05', dateFinReelle: '2026-06-05',
    technicienId: '2',
    commentaire: 'Rétroviseur remplacé', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i22', clientId: 'c22', clientNom: 'KETOGLO Amévi', clientTel: '95789016',
    motoId: 'm22', motoModele: 'EVAME 150 Sport', motoImmatriculation: 'TG-456-QR',
    probleme: 'Embrayage dur', type: 'reparation', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-18', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i23', clientId: 'c23', clientNom: 'SEGBEFIA Nana', clientTel: '96890127',
    motoId: 'm23', motoModele: 'EVAME 300 Maxi', motoImmatriculation: 'TG-789-ST',
    probleme: 'Révision 5 000 km', type: 'maintenance', statut: 'terminee', 
    date: '2026-06-03', dateFinPrevue: '2026-06-04', dateFinReelle: '2026-06-04',
    technicienId: '6',
    commentaire: 'Révision effectuée - changement d\'huile et filtres', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i24', clientId: 'c24', clientNom: 'ABOTSI Kodzo', clientTel: '97901238',
    motoId: 'm24', motoModele: 'EVAME 300 Maxi', motoImmatriculation: 'TG-012-UV',
    probleme: 'Système d\'alarme défaillant', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-12', dateFinPrevue: '2026-06-17', 
    technicienId: '2',
    commentaire: 'Diagnostic en cours - centrale alarme à vérifier', priorite: 'moyenne',
  }),
  enrichirIntervention({ 
    id: 'i25', clientId: 'c25', clientNom: 'MENSAH Akua', clientTel: '90345612',
    motoId: 'm25', motoModele: 'EVAME 80 Junior', motoImmatriculation: 'TG-345-WX',
    probleme: 'Pédale de frein cassée', type: 'urgence', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-16', priorite: 'haute',
  }),
  enrichirIntervention({ 
    id: 'i26', clientId: 'c26', clientNom: 'DJEDJE Sénam', clientTel: '91456723',
    motoId: 'm26', motoModele: 'EVAME 110 Eco', motoImmatriculation: 'TG-678-YZ',
    probleme: 'Révision 10 000 km', type: 'maintenance', statut: 'en_traitement', 
    date: '2026-06-14', dateFinPrevue: '2026-06-17', 
    technicienId: '6',
    commentaire: 'En cours - remplacement des filtres', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i27', clientId: 'c27', clientNom: 'WOROU Essobozou', clientTel: '92567834',
    motoId: 'm27', motoModele: 'EVAME 200 Pro', motoImmatriculation: 'TG-901-AB',
    probleme: 'Chauffage moteur excessif', type: 'urgence', statut: 'terminee', 
    date: '2026-06-05', dateFinPrevue: '2026-06-06', dateFinReelle: '2026-06-06',
    technicienId: '2',
    commentaire: 'Radiateur nettoyé - liquide de refroidissement changé - OK', priorite: 'haute',
  }),
  enrichirIntervention({ 
    id: 'i28', clientId: 'c28', clientNom: 'AZADEME Makafui', clientTel: '93678945',
    motoId: 'm28', motoModele: 'EVAME 125 Cargo', motoImmatriculation: 'TG-234-CD',
    probleme: 'Coffre arrière ne ferme pas', type: 'reparation', statut: 'nouvelle', 
    date: '2026-06-16', dateFinPrevue: '2026-06-17', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i29', clientId: 'c29', clientNom: 'TSOLENYAR Edem', clientTel: '94789056',
    motoId: 'm29', motoModele: 'EVAME 135 Agri', motoImmatriculation: 'TG-567-EF',
    probleme: 'Révision 12 000 km', type: 'maintenance', statut: 'terminee', 
    date: '2026-06-02', dateFinPrevue: '2026-06-03', dateFinReelle: '2026-06-03',
    technicienId: '6',
    commentaire: 'Révision complète - tout est conforme', priorite: 'basse',
  }),
  enrichirIntervention({ 
    id: 'i30', clientId: 'c30', clientNom: 'AKAKPO Viviane', clientTel: '95890167',
    motoId: 'm30', motoModele: 'EVAME 250 Elite', motoImmatriculation: 'TG-890-GH',
    probleme: 'Bruit de claquement au démarrage', type: 'reparation', statut: 'en_traitement', 
    date: '2026-06-11', dateFinPrevue: '2026-06-18', 
    technicienId: '2',
    commentaire: 'Soupapes à régler - pièces de réglage commandées', priorite: 'haute',
  }),
];