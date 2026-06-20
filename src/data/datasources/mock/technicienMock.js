// src/data/mock/mockTechniciens.ts
export const MOCK_TECHNICIENS = [
    {
        id: '2',
        nom: 'AKAKPO',
        prenom: 'Ama',
        email: 'sav@evame.tg',
        telephone: '+228 90 11 22 33',
        specialite: ['mecanique', 'generaliste'],
        niveaux: {
            mecanique: 'expert',
            generaliste: 'confirmé',
        },
        disponibilite: {
            jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
            heures: {
                debut: '07:30',
                fin: '18:00',
            },
        },
        interventionsEnCours: 3,
        interventionsRealisees: 156,
        tauxSatisfaction: 4.7,
        dateEmbauche: '2021-03-15',
        actif: true,
        createdAt: '2021-03-15T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '5',
        nom: 'BOKO',
        prenom: 'Tété',
        email: 'tete.boko@evame.tg',
        telephone: '+228 90 11 22 33',
        specialite: ['mecanique', 'generaliste'],
        niveaux: {
            mecanique: 'expert',
            generaliste: 'confirmé',
        },
        disponibilite: {
            jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
            heures: {
                debut: '07:30',
                fin: '18:00',
            },
        },
        interventionsEnCours: 3,
        interventionsRealisees: 156,
        tauxSatisfaction: 4.7,
        dateEmbauche: '2021-03-15',
        actif: true,
        createdAt: '2021-03-15T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '6',
        nom: 'AKAKPO',
        prenom: 'Viviane',
        email: 'viviane.akakpo@evame.tg',
        telephone: '+228 91 22 33 44',
        specialite: ['electronique', 'diagnostic'],
        niveaux: {
            electronique: 'expert',
            diagnostic: 'expert',
            mecanique: 'confirmé',
        },
        disponibilite: {
            jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
            heures: {
                debut: '08:00',
                fin: '18:30',
            },
        },
        interventionsEnCours: 2,
        interventionsRealisees: 98,
        tauxSatisfaction: 4.9,
        dateEmbauche: '2023-06-01',
        actif: true,
        createdAt: '2023-06-01T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '7',
        nom: 'ADJOVI',
        prenom: 'Koffi',
        email: 'koffi.adjovi@evame.tg',
        telephone: '+228 92 33 44 55',
        specialite: ['carrosserie', 'generaliste'],
        niveaux: {
            carrosserie: 'expert',
            generaliste: 'confirmé',
        },
        disponibilite: {
            jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
            heures: {
                debut: '08:30',
                fin: '17:30',
            },
        },
        interventionsEnCours: 1,
        interventionsRealisees: 67,
        tauxSatisfaction: 4.5,
        dateEmbauche: '2024-01-10',
        actif: true,
        createdAt: '2024-01-10T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '8',
        nom: 'GBEDEME',
        prenom: 'Akou',
        email: 'akou.gbedeme@evame.tg',
        telephone: '+228 93 44 55 66',
        specialite: ['diagnostic', 'electronique'],
        niveaux: {
            diagnostic: 'confirmé',
            electronique: 'confirmé',
        },
        disponibilite: {
            jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
            heures: {
                debut: '07:00',
                fin: '16:00',
            },
        },
        interventionsEnCours: 0,
        interventionsRealisees: 34,
        tauxSatisfaction: 4.8,
        dateEmbauche: '2025-09-15',
        actif: true,
        createdAt: '2025-09-15T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
];
// Fonctions utilitaires
export const getTechnicienById = (id) => {
    return MOCK_TECHNICIENS.find(t => t.id === id);
};
export const getTechniciensActifs = () => {
    return MOCK_TECHNICIENS.filter(t => t.actif);
};
