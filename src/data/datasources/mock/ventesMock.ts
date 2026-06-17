// src/data/mock/mockVentes.ts
import { Vente } from '@/domain/models/Vente';

export const MOCK_VENTES: Vente[] = [
  // ======== ANNÉE 2025 ========
  // Octobre 2025
  { 
    id: 'v1',  clientId: 'c1',  clientNom: 'KOFFI Mensah',      clientTel: '90112233',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2025-10-05', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v2',  clientId: 'c2',  clientNom: 'AGBA Kossi',        clientTel: '91223344',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2025-10-12', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v3',  clientId: 'c3',  clientNom: 'LAWSON Adjoa',      clientTel: '92334455',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2025-10-18', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v4',  clientId: 'c4',  clientNom: 'DOSSOU Mawuli',     clientTel: '93445566',
    motoId: 'm4',  motoModele: 'EVAME 200 Pro',    motoMarque: 'EVAME',
    montant: 750000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2025-10-25', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v5',  clientId: 'c5',  clientNom: 'AMEGBO Kafui',      clientTel: '94556677',
    motoId: 'm6',  motoModele: 'EVAME 80 Junior',  motoMarque: 'EVAME',
    montant: 190000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2025-11-03', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v6',  clientId: 'c6',  clientNom: 'TOGBE Elikplim',    clientTel: '95667788',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2025-11-10', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v7',  clientId: 'c7',  clientNom: 'AFAVI Séna',        clientTel: '96778899',
    motoId: 'm9',  motoModele: 'EVAME 175 Touring', motoMarque: 'EVAME',
    montant: 610000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2025-11-17', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v8',  clientId: 'c8',  clientNom: 'NOUATIN Kokou',     clientTel: '97889900',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2025-11-22', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v9',  clientId: 'c9',  clientNom: 'AGBEKO Yawa',       clientTel: '90123456',
    motoId: 'm18', motoModele: 'EVAME 135 Agri',   motoMarque: 'EVAME',
    montant: 460000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2025-11-28', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v10', clientId: 'c10', clientNom: 'SOSSOU Dodzi',      clientTel: '91234567',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2025-12-05', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v11', clientId: 'c11', clientNom: 'AMETOWU Fafa',      clientTel: '92345678',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2025-12-10', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v12', clientId: 'c12', clientNom: 'DEGBOE Komi',       clientTel: '93456789',
    motoId: 'm4',  motoModele: 'EVAME 200 Pro',    motoMarque: 'EVAME',
    montant: 750000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2025-12-15', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v13', clientId: 'c13', clientNom: 'HOUNTON Akossiwa',  clientTel: '94567890',
    motoId: 'm14', motoModele: 'EVAME 250 Elite',  motoMarque: 'EVAME',
    montant: 980000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2025-12-20', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v14', clientId: 'c14', clientNom: 'FIADJOE Elom',      clientTel: '95678901',
    motoId: 'm6',  motoModele: 'EVAME 80 Junior',  motoMarque: 'EVAME',
    montant: 190000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2025-12-24', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v15', clientId: 'c15', clientNom: 'KUEVI Mawuena',     clientTel: '96789012',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2025-12-28', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },

  // ======== ANNÉE 2026 ========
  // Janvier 2026
  { 
    id: 'v16', clientId: 'c16', clientNom: 'AKAPO Selorm',      clientTel: '97890123',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-01-06', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v17', clientId: 'c17', clientNom: 'GAKPO Kofi',        clientTel: '90234561',
    motoId: 'm9',  motoModele: 'EVAME 175 Touring', motoMarque: 'EVAME',
    montant: 610000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-01-10', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v18', clientId: 'c18', clientNom: 'AMEWODE Esinam',    clientTel: '91345672',
    motoId: 'm18', motoModele: 'EVAME 135 Agri',   motoMarque: 'EVAME',
    montant: 460000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-01-14', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v19', clientId: 'c19', clientNom: 'AVOSEH Gameli',     clientTel: '92456783',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-01-18', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v20', clientId: 'c20', clientNom: 'DONKOR Tété',       clientTel: '93567894',
    motoId: 'm23', motoModele: 'EVAME 300 Maxi',   motoMarque: 'EVAME',
    montant: 1250000, modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-01-22', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v21', clientId: 'c21', clientNom: 'HLOMADOR Kwame',    clientTel: '94678905',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-01-25', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v22', clientId: 'c22', clientNom: 'KETOGLO Amévi',     clientTel: '95789016',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-01-28', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },

  // Février 2026
  { 
    id: 'v23', clientId: 'c23', clientNom: 'SEGBEFIA Nana',     clientTel: '96890127',
    motoId: 'm4',  motoModele: 'EVAME 200 Pro',    motoMarque: 'EVAME',
    montant: 750000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-02-04', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v24', clientId: 'c24', clientNom: 'ABOTSI Kodzo',      clientTel: '97901238',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-02-08', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v25', clientId: 'c25', clientNom: 'MENSAH Akua',       clientTel: '90345612',
    motoId: 'm6',  motoModele: 'EVAME 80 Junior',  motoMarque: 'EVAME',
    montant: 190000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-02-12', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v26', clientId: 'c26', clientNom: 'DJEDJE Sénam',      clientTel: '91456723',
    motoId: 'm18', motoModele: 'EVAME 135 Agri',   motoMarque: 'EVAME',
    montant: 460000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-02-16', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v27', clientId: 'c27', clientNom: 'WOROU Essobozou',   clientTel: '92567834',
    motoId: 'm9',  motoModele: 'EVAME 175 Touring', motoMarque: 'EVAME',
    montant: 610000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-02-20', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v28', clientId: 'c28', clientNom: 'AZADEME Makafui',   clientTel: '93678945',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-02-24', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v29', clientId: 'c29', clientNom: 'TSOLENYAR Edem',    clientTel: '94789056',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-02-27', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },

  // Mars 2026
  { 
    id: 'v30', clientId: 'c30', clientNom: 'AKAKPO Viviane',    clientTel: '95890167',
    motoId: 'm14', motoModele: 'EVAME 250 Elite',  motoMarque: 'EVAME',
    montant: 980000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-03-03', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v31', clientId: 'c31', clientNom: 'KOBLA Dzidzor',     clientTel: '96901278',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-03-07', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v32', clientId: 'c32', clientNom: 'LEKELE Honam',      clientTel: '97012389',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-03-11', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v33', clientId: 'c33', clientNom: 'TSIGBEY Kafui',     clientTel: '90456712',
    motoId: 'm4',  motoModele: 'EVAME 200 Pro',    motoMarque: 'EVAME',
    montant: 750000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-03-15', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v34', clientId: 'c34', clientNom: 'AMEDOME Gbéno',     clientTel: '91567823',
    motoId: 'm6',  motoModele: 'EVAME 80 Junior',  motoMarque: 'EVAME',
    montant: 190000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-03-18', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v35', clientId: 'c35', clientNom: 'AGBODZA Koakou',    clientTel: '92678934',
    motoId: 'm18', motoModele: 'EVAME 135 Agri',   motoMarque: 'EVAME',
    montant: 460000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-03-22', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v36', clientId: 'c36', clientNom: 'ABLA Sètondji',     clientTel: '93789045',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-03-26', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v37', clientId: 'c37', clientNom: 'GBLONDZE Mawulom',  clientTel: '94890156',
    motoId: 'm23', motoModele: 'EVAME 300 Maxi',   motoMarque: 'EVAME',
    montant: 1250000, modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-03-29', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },

  // Avril 2026
  { 
    id: 'v38', clientId: 'c38', clientNom: 'KUENYEFU Dela',     clientTel: '95901267',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-04-03', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v39', clientId: 'c39', clientNom: 'DOGBATSE Ekoue',    clientTel: '96012378',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-04-07', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v40', clientId: 'c40', clientNom: 'APEDO Toma',        clientTel: '97123489',
    motoId: 'm9',  motoModele: 'EVAME 175 Touring', motoMarque: 'EVAME',
    montant: 610000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-04-10', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v41', clientId: 'c41', clientNom: 'HOTOR Abra',        clientTel: '90567812',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-04-14', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v42', clientId: 'c42', clientNom: 'YIGBE Kofi',        clientTel: '91678923',
    motoId: 'm14', motoModele: 'EVAME 250 Elite',  motoMarque: 'EVAME',
    montant: 980000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-04-18', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v43', clientId: 'c43', clientNom: 'AMEWUNOU Délali',   clientTel: '92789034',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-04-21', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v44', clientId: 'c44', clientNom: 'GBATI Senyo',       clientTel: '93890145',
    motoId: 'm6',  motoModele: 'EVAME 80 Junior',  motoMarque: 'EVAME',
    montant: 190000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-04-25', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v45', clientId: 'c45', clientNom: 'KOMIVI Akossiwa',   clientTel: '94901256',
    motoId: 'm18', motoModele: 'EVAME 135 Agri',   motoMarque: 'EVAME',
    montant: 460000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-04-28', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },

  // Mai 2026
  { 
    id: 'v46', clientId: 'c46', clientNom: 'TOSSOU Homevor',    clientTel: '95012367',
    motoId: 'm4',  motoModele: 'EVAME 200 Pro',    motoMarque: 'EVAME',
    montant: 750000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-05-02', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v47', clientId: 'c47', clientNom: 'FOLI Yawo',         clientTel: '96123478',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-05-06', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v48', clientId: 'c48', clientNom: 'AGANA Kossivi',     clientTel: '97234589',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-05-09', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v49', clientId: 'c49', clientNom: 'SEDOR Mawuli',      clientTel: '90678912',
    motoId: 'm23', motoModele: 'EVAME 300 Maxi',   motoMarque: 'EVAME',
    montant: 1250000, modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-05-13', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v50', clientId: 'c50', clientNom: 'AMOU Sitsofe',      clientTel: '91789023',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-05-17', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v51', clientId: 'c51', clientNom: 'KPADENOU Modeste',  clientTel: '92890134',
    motoId: 'm9',  motoModele: 'EVAME 175 Touring', motoMarque: 'EVAME',
    montant: 610000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-05-20', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v52', clientId: 'c52', clientNom: 'MAWULIKPE Innocent',clientTel: '93901245',
    motoId: 'm5',  motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-05-24', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v53', clientId: 'c53', clientNom: 'FIAGBE Koffi',      clientTel: '94012356',
    motoId: 'm14', motoModele: 'EVAME 250 Elite',  motoMarque: 'EVAME',
    montant: 980000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-05-27', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v54', clientId: 'c54', clientNom: 'AZIAKOU Abla',      clientTel: '95123467',
    motoId: 'm6',  motoModele: 'EVAME 80 Junior',  motoMarque: 'EVAME',
    montant: 190000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-05-30', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },

  // Juin 2026
  { 
    id: 'v55', clientId: 'c55', clientNom: 'FIANKU Edem',       clientTel: '96234578',
    motoId: 'm1',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'payee',  date: '2026-06-02', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v56', clientId: 'c56', clientNom: 'TETA Yéyé',         clientTel: '97345689',
    motoId: 'm18', motoModele: 'EVAME 135 Agri',   motoMarque: 'EVAME',
    montant: 460000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'payee',  date: '2026-06-05', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v57', clientId: 'c57', clientNom: 'ABREBO Sena',       clientTel: '90789012',
    motoId: 'm4',  motoModele: 'EVAME 200 Pro',    motoMarque: 'EVAME',
    montant: 750000,  modeAchat: 'comptant',  modePaiement: 'especes',  
    statut: 'payee',  date: '2026-06-08', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },
  { 
    id: 'v58', clientId: 'c58', clientNom: 'ABALO Kokou',       clientTel: '91890123',
    motoId: 'm16', motoModele: 'EVAME 110 Eco',    motoMarque: 'EVAME',
    montant: 230000,  modeAchat: 'comptant',  modePaiement: 'mobile_money', 
    statut: 'en_attente', date: '2026-06-11', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo' 
  },
  { 
    id: 'v59', clientId: 'c59', clientNom: 'FIANU Mawuli',      clientTel: '92901234',
    motoId: 'm2',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'en_attente', date: '2026-06-14', commercialId: 'u2', commercialNom: 'ADJOVI Séna' 
  },
  { 
    id: 'v60', clientId: 'c60', clientNom: 'TSEVI Akpédjé',     clientTel: '93012345',
    motoId: 'm23', motoModele: 'EVAME 300 Maxi',   motoMarque: 'EVAME',
    montant: 1250000, modeAchat: 'comptant',  modePaiement: 'virement',  
    statut: 'en_attente', date: '2026-06-16', commercialId: 'u1', commercialNom: 'MENSAH Kofi' 
  },

  // ======== VENTES EN LEASING ========
  { 
    id: 'v61', clientId: 'c1',  clientNom: 'KOFFI Mensah',      clientTel: '90112233',
    motoId: 'm3',  motoModele: 'EVAME 100 City',   motoMarque: 'EVAME',
    montant: 360000,  modeAchat: 'leasing',  modePaiement: 'mobile_money', 
    statut: 'en_leasing', date: '2026-01-07', commercialId: 'u1', commercialNom: 'MENSAH Kofi',
    leasingId: 'l1'
  },
  { 
    id: 'v62', clientId: 'c2',  clientNom: 'AGBA Kossi',        clientTel: '91223344',
    motoId: 'm8',  motoModele: 'EVAME 150 Sport',  motoMarque: 'EVAME',
    montant: 520000,  modeAchat: 'leasing',  modePaiement: 'virement',  
    statut: 'en_leasing', date: '2026-02-15', commercialId: 'u2', commercialNom: 'ADJOVI Séna',
    leasingId: 'l2'
  },
  { 
    id: 'v63', clientId: 'c3',  clientNom: 'LAWSON Adjoa',      clientTel: '92334455',
    motoId: 'm10', motoModele: 'EVAME 100 City',   motoMarque: 'EVAME',
    montant: 280000,  modeAchat: 'leasing',  modePaiement: 'especes',  
    statut: 'en_leasing', date: '2025-12-01', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo',
    leasingId: 'l3'
  },
  { 
    id: 'v64', clientId: 'c4',  clientNom: 'DOSSOU Mawuli',     clientTel: '93445566',
    motoId: 'm11', motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'leasing',  modePaiement: 'virement',  
    statut: 'en_leasing', date: '2026-03-10', commercialId: 'u1', commercialNom: 'MENSAH Kofi',
    leasingId: 'l4'
  },
  { 
    id: 'v65', clientId: 'c5',  clientNom: 'AMEGBO Kafui',      clientTel: '94556677',
    motoId: 'm7',  motoModele: 'EVAME 125 CC',     motoMarque: 'EVAME',
    montant: 380000,  modeAchat: 'leasing',  modePaiement: 'mobile_money', 
    statut: 'en_leasing', date: '2026-04-05', commercialId: 'u2', commercialNom: 'ADJOVI Séna',
    leasingId: 'l5'
  },
  { 
    id: 'v66', clientId: 'c6',  clientNom: 'TOGBE Elikplim',    clientTel: '95667788',
    motoId: 'm12', motoModele: 'EVAME 125 Cargo',  motoMarque: 'EVAME',
    montant: 420000,  modeAchat: 'leasing',  modePaiement: 'especes',  
    statut: 'en_leasing', date: '2026-05-01', commercialId: 'u3', commercialNom: 'KPEGLI Kodjo',
    leasingId: 'l6'
  },
];