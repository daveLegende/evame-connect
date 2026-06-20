// src/data/mock/mockCommerciaux.ts
export const MOCK_COMMERCIAUX = [
    {
        id: '1',
        nom: 'MENSAH',
        prenom: 'Kofi',
        email: 'kofi.mensah@evame.tg',
        telephone: '+228 90 12 34 56',
        matricule: 'COM-2024-001',
        secteur: 'Lomé',
        objectif: {
            annuel: 4500000,
            mensuel: 375000,
        },
        performances: {
            ventes: 156,
            leasing: 23,
            total: 179,
        },
        dateEmbauche: '2022-01-15',
        actif: true,
        createdAt: '2022-01-15T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '2',
        nom: 'ADJOVI',
        prenom: 'Séna',
        email: 'sena.adjovi@evame.tg',
        telephone: '+228 91 23 45 67',
        matricule: 'COM-2024-002',
        secteur: 'Tsévié',
        objectif: {
            annuel: 3500000,
            mensuel: 291667,
        },
        performances: {
            ventes: 98,
            leasing: 15,
            total: 113,
        },
        dateEmbauche: '2023-06-01',
        actif: true,
        createdAt: '2023-06-01T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '3',
        nom: 'KPEGLI',
        prenom: 'Kodjo',
        email: 'kodjo.kpegli@evame.tg',
        telephone: '+228 92 34 56 78',
        matricule: 'COM-2024-003',
        secteur: 'Aného',
        objectif: {
            annuel: 2800000,
            mensuel: 233333,
        },
        performances: {
            ventes: 72,
            leasing: 10,
            total: 82,
        },
        dateEmbauche: '2024-03-01',
        actif: true,
        createdAt: '2024-03-01T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '4',
        nom: 'AGBOKOU',
        prenom: 'Ethel',
        email: 'ethel.agbokou@evame.tg',
        telephone: '+228 93 45 67 89',
        matricule: 'COM-2024-004',
        secteur: 'Kpalimé',
        objectif: {
            annuel: 2200000,
            mensuel: 183333,
        },
        performances: {
            ventes: 45,
            leasing: 8,
            total: 53,
        },
        dateEmbauche: '2025-01-10',
        actif: true,
        createdAt: '2025-01-10T08:00:00.000Z',
        updatedAt: '2026-06-16T10:00:00.000Z',
    },
    {
        id: '5',
        nom: 'DOVONOU',
        prenom: 'Kodjo',
        email: 'kodjo.dovonou@evame.tg',
        telephone: '+228 94 56 78 90',
        matricule: 'COM-2024-005',
        secteur: 'Atakpamé',
        objectif: {
            annuel: 1800000,
            mensuel: 150000,
        },
        performances: {
            ventes: 28,
            leasing: 5,
            total: 33,
        },
        dateEmbauche: '2025-08-15',
        actif: false,
        createdAt: '2025-08-15T08:00:00.000Z',
        updatedAt: '2026-05-30T10:00:00.000Z',
    },
];
// Fonctions utilitaires
export const getCommercialById = (id) => {
    return MOCK_COMMERCIAUX.find(c => c.id === id);
};
export const getCommerciauxActifs = () => {
    return MOCK_COMMERCIAUX.filter(c => c.actif);
};
export const getTopCommerciaux = (limit = 5) => {
    return [...MOCK_COMMERCIAUX]
        .filter(c => c.actif)
        .sort((a, b) => b.performances.total - a.performances.total)
        .slice(0, limit);
};
