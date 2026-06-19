// src/data/mock/mockLeasing.ts
import { LeasingContrat } from '@/domain/models/LeasingContrat';
import { PaiementLeasing } from '@/domain/models/LeasingPaiement';
import { getCommercialById } from './commerciauxMock';

// Fonction pour enrichir un contrat avec le commercial
const enrichirContrat = (data: any): LeasingContrat => {
  const commercial = data.commercialId ? getCommercialById(data.commercialId) : undefined;
  const { commercialId, ...rest } = data;
  
  return {
    ...rest,
    commercial,
    commercialId,
  };
};

// Historique des paiements
const createPaiements = (
  contratId: string, 
  debut: string, 
  frequence: 'journalier' | 'hebdomadaire' | 'mensuel', 
  montantJour: number, 
  totalPaye: number
): PaiementLeasing[] => {
  const paiements: PaiementLeasing[] = [];
  const debutDate = new Date(debut);
  let montantTotal = 0;
  let index = 0;
  
  while (montantTotal < totalPaye) {
    let montantPaiement = 0;
    let interval = 1;
    
    if (frequence === 'journalier') {
      montantPaiement = montantJour;
      interval = 1;
    } else if (frequence === 'hebdomadaire') {
      montantPaiement = montantJour * 7;
      interval = 7;
    } else { // mensuel
      montantPaiement = montantJour * 30;
      interval = 30;
    }
    
    if (montantTotal + montantPaiement > totalPaye) {
      montantPaiement = totalPaye - montantTotal;
    }
    
    if (montantPaiement > 0) {
      const paiementDate = new Date(debutDate);
      paiementDate.setDate(paiementDate.getDate() + (index * interval));
      
      paiements.push({
        id: `p${contratId}-${index + 1}`,
        date: paiementDate.toISOString().split('T')[0],
        montant: Math.round(montantPaiement),
        frequence: frequence,
        modePaiement: ['especes', 'virement', 'mobile_money'][index % 3] as any,
        reference: `REF-${String(index + 1).padStart(4, '0')}`,
        commentaire: `Paiement ${frequence} ${index + 1}`
      });
    }
    
    montantTotal += montantPaiement;
    index++;
  }
  
  return paiements;
};

export const MOCK_LEASING: LeasingContrat[] = [
  // Contrats pour Kofi MENSAH (id: '1')
  enrichirContrat({
    id: 'l1',
    clientId: 'c1',
    clientNom: 'KOFFI Mensah',
    clientTel: '90112233',
    motoId: 'm3',
    motoModele: 'EVAME 100 City',
    venteId: 'v61',
    dateDebut: '2026-01-07',
    dureeJours: 180,
    dateFinPrevue: '2026-07-06',
    montantTotal: 360000,
    montantJournalier: 2000,
    frequence: 'journalier',
    montantPaye: 200000,
    resteAPayer: 160000,
    progression: 55.56,
    statut: 'actif',
    dernierPaiement: '2026-06-01',
    prochainPaiement: '2026-06-02',
    historiquePaiements: createPaiements('l1', '2026-01-07', 'journalier', 2000, 200000),
    observations: 'Client ponctuel',
    commercialId: '1' // ✅ Kofi MENSAH
  }),
  enrichirContrat({
    id: 'l2',
    clientId: 'c2',
    clientNom: 'AGBA Kossi',
    clientTel: '91223344',
    motoId: 'm8',
    motoModele: 'EVAME 150 Sport',
    venteId: 'v62',
    dateDebut: '2026-02-15',
    dureeJours: 180,
    dateFinPrevue: '2026-08-14',
    montantTotal: 520000,
    montantJournalier: 2889,
    frequence: 'hebdomadaire',
    montantPaye: 120000,
    resteAPayer: 400000,
    progression: 23.08,
    statut: 'en_retard',
    dernierPaiement: '2026-05-20',
    prochainPaiement: '2026-05-27',
    historiquePaiements: createPaiements('l2', '2026-02-15', 'hebdomadaire', 2889, 120000),
    observations: 'Retard de paiement - contacter client',
    commercialId: '1' // ✅ Kofi MENSAH
  }),
  enrichirContrat({
    id: 'l6',
    clientId: 'c6',
    clientNom: 'TOGBE Elikplim',
    clientTel: '95667788',
    motoId: 'm12',
    motoModele: 'EVAME 125 Cargo',
    venteId: 'v66',
    dateDebut: '2026-05-01',
    dureeJours: 180,
    dateFinPrevue: '2026-10-28',
    montantTotal: 420000,
    montantJournalier: 2333,
    frequence: 'mensuel',
    montantPaye: 30000,
    resteAPayer: 390000,
    progression: 7.14,
    statut: 'actif',
    dernierPaiement: '2026-05-15',
    prochainPaiement: '2026-06-15',
    historiquePaiements: createPaiements('l6', '2026-05-01', 'mensuel', 2333, 30000),
    commercialId: '1' // ✅ Kofi MENSAH
  }),
  enrichirContrat({
    id: 'l9',
    clientId: 'c20',
    clientNom: 'DONKOR Tété',
    clientTel: '93567894',
    motoId: 'm22',
    motoModele: 'EVAME 150 Sport',
    venteId: "",
    dateDebut: '2026-04-20',
    dureeJours: 180,
    dateFinPrevue: '2026-10-17',
    montantTotal: 520000,
    montantJournalier: 2889,
    frequence: 'mensuel',
    montantPaye: 55000,
    resteAPayer: 465000,
    progression: 10.58,
    statut: 'actif',
    dernierPaiement: '2026-05-20',
    prochainPaiement: '2026-06-20',
    historiquePaiements: createPaiements('l9', '2026-04-20', 'mensuel', 2889, 55000),
    commercialId: '1' // ✅ Kofi MENSAH
  }),

  // Contrats pour Séna ADJOVI (id: '2')
  enrichirContrat({
    id: 'l3',
    clientId: 'c3',
    clientNom: 'LAWSON Adjoa',
    clientTel: '92334455',
    motoId: 'm10',
    motoModele: 'EVAME 100 City',
    venteId: 'v63',
    dateDebut: '2025-12-01',
    dureeJours: 180,
    dateFinPrevue: '2026-05-30',
    montantTotal: 280000,
    montantJournalier: 1556,
    frequence: 'mensuel',
    montantPaye: 280000,
    resteAPayer: 0,
    progression: 100,
    statut: 'termine',
    dernierPaiement: '2026-06-10',
    prochainPaiement: "",
    historiquePaiements: createPaiements('l3', '2025-12-01', 'mensuel', 1556, 280000),
    observations: 'Contrat terminé - Moto rendue',
    commercialId: '2' // ✅ Séna ADJOVI
  }),
  enrichirContrat({
    id: 'l4',
    clientId: 'c4',
    clientNom: 'DOSSOU Mawuli',
    clientTel: '93445566',
    motoId: 'm11',
    motoModele: 'EVAME 125 Cargo',
    venteId: 'v64',
    dateDebut: '2026-03-10',
    dureeJours: 180,
    dateFinPrevue: '2026-09-06',
    montantTotal: 420000,
    montantJournalier: 2333,
    frequence: 'journalier',
    montantPaye: 60000,
    resteAPayer: 360000,
    progression: 14.29,
    statut: 'actif',
    dernierPaiement: '2026-04-15',
    prochainPaiement: '2026-04-16',
    historiquePaiements: createPaiements('l4', '2026-03-10', 'journalier', 2333, 60000),
    observations: 'Premiers paiements effectués',
    commercialId: '2' // ✅ Séna ADJOVI
  }),
  enrichirContrat({
    id: 'l7',
    clientId: 'c10',
    clientNom: 'SOSSOU Dodzi',
    clientTel: '91234567',
    motoId: 'm15',
    motoModele: 'EVAME 250 Elite',
    venteId: "",
    dateDebut: '2026-02-01',
    dureeJours: 180,
    dateFinPrevue: '2026-07-31',
    montantTotal: 980000,
    montantJournalier: 5444,
    frequence: 'journalier',
    montantPaye: 450000,
    resteAPayer: 530000,
    progression: 45.92,
    statut: 'actif',
    dernierPaiement: '2026-06-16',
    prochainPaiement: '2026-06-17',
    historiquePaiements: createPaiements('l7', '2026-02-01', 'journalier', 5444, 450000),
    observations: 'Paiements réguliers',
    commercialId: '2' // ✅ Séna ADJOVI
  }),
  enrichirContrat({
    id: 'l10',
    clientId: 'c25',
    clientNom: 'MENSAH Akua',
    clientTel: '90345612',
    motoId: 'm25',
    motoModele: 'EVAME 80 Junior',
    venteId: "",
    dateDebut: '2026-05-05',
    dureeJours: 180,
    dateFinPrevue: '2026-11-01',
    montantTotal: 190000,
    montantJournalier: 1056,
    frequence: 'journalier',
    montantPaye: 35000,
    resteAPayer: 155000,
    progression: 18.42,
    statut: 'actif',
    dernierPaiement: '2026-06-16',
    prochainPaiement: '2026-06-17',
    historiquePaiements: createPaiements('l10', '2026-05-05', 'journalier', 1056, 35000),
    commercialId: '2' // ✅ Séna ADJOVI
  }),

  // Contrats pour Kodjo KPEGLI (id: '3')
  enrichirContrat({
    id: 'l5',
    clientId: 'c5',
    clientNom: 'AMEGBO Kafui',
    clientTel: '94556677',
    motoId: 'm7',
    motoModele: 'EVAME 125 CC',
    venteId: 'v65',
    dateDebut: '2026-04-05',
    dureeJours: 180,
    dateFinPrevue: '2026-10-02',
    montantTotal: 380000,
    montantJournalier: 2111,
    frequence: 'hebdomadaire',
    montantPaye: 80000,
    resteAPayer: 300000,
    progression: 21.05,
    statut: 'actif',
    dernierPaiement: '2026-05-25',
    prochainPaiement: '2026-06-01',
    historiquePaiements: createPaiements('l5', '2026-04-05', 'hebdomadaire', 2111, 80000),
    commercialId: '3' // ✅ Kodjo KPEGLI
  }),
  enrichirContrat({
    id: 'l8',
    clientId: 'c15',
    clientNom: 'KUEVI Mawuena',
    clientTel: '96789012',
    motoId: 'm19',
    motoModele: 'EVAME 135 Agri',
    venteId: "",
    dateDebut: '2026-03-15',
    dureeJours: 180,
    dateFinPrevue: '2026-09-11',
    montantTotal: 460000,
    montantJournalier: 2556,
    frequence: 'hebdomadaire',
    montantPaye: 150000,
    resteAPayer: 310000,
    progression: 32.61,
    statut: 'en_retard',
    dernierPaiement: '2026-05-10',
    prochainPaiement: '2026-05-17',
    historiquePaiements: createPaiements('l8', '2026-03-15', 'hebdomadaire', 2556, 150000),
    observations: 'Retard de 30 jours - relance envoyée',
    commercialId: '3' // ✅ Kodjo KPEGLI
  }),
  enrichirContrat({
    id: 'l11',
    clientId: 'c30',
    clientNom: 'AKAKPO Viviane',
    clientTel: '95890167',
    motoId: 'm27',
    motoModele: 'EVAME 200 Pro',
    venteId: "",
    dateDebut: '2026-01-20',
    dureeJours: 180,
    dateFinPrevue: '2026-07-19',
    montantTotal: 750000,
    montantJournalier: 4167,
    frequence: 'hebdomadaire',
    montantPaye: 500000,
    resteAPayer: 250000,
    progression: 66.67,
    statut: 'actif',
    dernierPaiement: '2026-06-16',
    prochainPaiement: '2026-06-23',
    historiquePaiements: createPaiements('l11', '2026-01-20', 'hebdomadaire', 4167, 500000),
    commercialId: '3' // ✅ Kodjo KPEGLI
  }),

  // Contrats pour Ethel AGBOKOU (id: 'u4')
  enrichirContrat({
    id: 'l12',
    clientId: 'c35',
    clientNom: 'AGBODZA Koakou',
    clientTel: '92678934',
    motoId: 'm28',
    motoModele: 'EVAME 125 Cargo',
    venteId: "",
    dateDebut: '2026-06-01',
    dureeJours: 180,
    dateFinPrevue: '2026-11-28',
    montantTotal: 420000,
    montantJournalier: 2333,
    frequence: 'mensuel',
    montantPaye: 0,
    resteAPayer: 420000,
    progression: 0,
    statut: 'actif',
    dernierPaiement: null,
    prochainPaiement: '2026-07-01',
    historiquePaiements: [],
    observations: 'Nouveau contrat - premier paiement à venir',
    commercialId: 'u4' // ✅ Ethel AGBOKOU
  }),
  enrichirContrat({
    id: 'l13',
    clientId: 'c40',
    clientNom: 'APEDO Toma',
    clientTel: '97123489',
    motoId: 'm30',
    motoModele: 'EVAME 250 Elite',
    venteId: "",
    dateDebut: '2025-11-15',
    dureeJours: 180,
    dateFinPrevue: '2026-05-14',
    montantTotal: 980000,
    montantJournalier: 5444,
    frequence: 'journalier',
    montantPaye: 920000,
    resteAPayer: 60000,
    progression: 93.88,
    statut: 'actif',
    dernierPaiement: '2026-06-14',
    prochainPaiement: '2026-06-15',
    historiquePaiements: createPaiements('l13', '2025-11-15', 'journalier', 5444, 920000),
    observations: 'Presque terminé',
    commercialId: 'u4' // ✅ Ethel AGBOKOU
  }),

  // Contrats pour Kodjo DOVONOU (id: 'u9') - inactif
  enrichirContrat({
    id: 'l14',
    clientId: 'c45',
    clientNom: 'KOMIVI Akossiwa',
    clientTel: '94901256',
    motoId: 'm17',
    motoModele: 'EVAME 110 Eco',
    venteId: "",
    dateDebut: '2026-04-01',
    dureeJours: 180,
    dateFinPrevue: '2026-09-28',
    montantTotal: 230000,
    montantJournalier: 1278,
    frequence: 'hebdomadaire',
    montantPaye: 25000,
    resteAPayer: 205000,
    progression: 10.87,
    statut: 'en_retard',
    dernierPaiement: '2026-04-15',
    prochainPaiement: '2026-04-22',
    historiquePaiements: createPaiements('l14', '2026-04-01', 'hebdomadaire', 1278, 25000),
    observations: 'Retard important - appeler client',
    commercialId: 'u9' // ✅ Kodjo DOVONOU (inactif)
  }),
  enrichirContrat({
    id: 'l15',
    clientId: 'c50',
    clientNom: 'AMOU Sitsofe',
    clientTel: '91789023',
    motoId: 'm20',
    motoModele: 'EVAME 175 Touring',
    venteId: "",
    dateDebut: '2026-05-20',
    dureeJours: 180,
    dateFinPrevue: '2026-11-16',
    montantTotal: 610000,
    montantJournalier: 3389,
    frequence: 'mensuel',
    montantPaye: 20000,
    resteAPayer: 590000,
    progression: 3.28,
    statut: 'actif',
    dernierPaiement: '2026-06-10',
    prochainPaiement: '2026-07-10',
    historiquePaiements: createPaiements('l15', '2026-05-20', 'mensuel', 3389, 20000),
    commercialId: 'u9' // ✅ Kodjo DOVONOU (inactif)
  }),
];