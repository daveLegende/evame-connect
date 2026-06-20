import { MOCK_VENTES } from './ventesMock';
import { MOCK_LEASING } from './leasingMock';
import { MOCK_MOTOS } from './motosMock';
// ============================================
// FONCTIONS DE CALCUL
// ============================================
// Calcul du chiffre d'affaires total
const calculateChiffreAffaires = () => {
    return MOCK_VENTES
        .filter(v => v.statut === 'payee' || v.statut === 'en_leasing')
        .reduce((total, v) => total + v.montant, 0);
};
// Calcul du chiffre d'affaires du mois en cours (Juin 2026)
const calculateChiffreAffairesMois = () => {
    const currentMonth = '2026-06';
    return MOCK_VENTES
        .filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') && v.date.startsWith(currentMonth))
        .reduce((total, v) => total + v.montant, 0);
};
// Calcul du nombre total de ventes
const calculateNombreVentes = () => {
    return MOCK_VENTES.filter(v => v.statut === 'payee' || v.statut === 'en_leasing').length;
};
// Calcul du nombre de ventes du mois
const calculateNombreVentesMois = () => {
    const currentMonth = '2026-06';
    return MOCK_VENTES.filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') && v.date.startsWith(currentMonth)).length;
};
// Calcul de l'évolution du CA (comparaison Mai vs Juin)
const calculateEvolutionCA = () => {
    const mayCA = MOCK_VENTES
        .filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') && v.date.startsWith('2026-05'))
        .reduce((total, v) => total + v.montant, 0);
    const juneCA = MOCK_VENTES
        .filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') && v.date.startsWith('2026-06'))
        .reduce((total, v) => total + v.montant, 0);
    if (mayCA === 0)
        return 0;
    return Math.round(((juneCA - mayCA) / mayCA) * 100);
};
// Calcul de l'évolution des ventes
const calculateEvolutionVentes = () => {
    const mayVentes = MOCK_VENTES
        .filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') && v.date.startsWith('2026-05'))
        .length;
    const juneVentes = MOCK_VENTES
        .filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') && v.date.startsWith('2026-06'))
        .length;
    if (mayVentes === 0)
        return 0;
    return Math.round(((juneVentes - mayVentes) / mayVentes) * 100);
};
// Alertes stock faible (seuil = 3)
const getAlertesStockFaible = () => {
    return MOCK_MOTOS
        .filter(m => m.stock > 0 && m.stock <= 3)
        .map(m => ({
        id: m.id,
        modele: `${m.marque} ${m.modele} (${m.couleur})`,
        stock: m.stock,
        seuil: 3
    }));
};
// Clients en retard de paiement leasing
const getClientsEnRetard = () => {
    const today = new Date('2026-06-17');
    return MOCK_LEASING
        .filter(l => l.statut === 'en_retard')
        .map(l => {
        const lastPayment = l.dernierPaiement ? new Date(l.dernierPaiement) : new Date(l.dateDebut);
        const daysDiff = Math.floor((today.getTime() - lastPayment.getTime()) / (1000 * 60 * 60 * 24));
        return {
            id: l.clientId,
            nom: l.clientNom,
            montantDu: l.resteAPayer,
            joursRetard: Math.max(0, daysDiff - 7) // Retard si +7 jours sans paiement
        };
    });
};
// Ventes par mois (derniers 12 mois)
const getVentesParMois = () => {
    const months = [
        '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12',
        '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'
    ];
    return months.map(month => {
        const ventesMois = MOCK_VENTES.filter(v => (v.statut === 'payee' || v.statut === 'en_leasing') &&
            v.date.startsWith(month));
        const [year, monthNum] = month.split('-');
        const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
        return {
            mois: `${monthNames[parseInt(monthNum) - 1]} ${year}`,
            ventes: ventesMois.length,
            ca: ventesMois.reduce((total, v) => total + v.montant, 0)
        };
    });
};
// Top 5 motos les plus vendues
const getTopMotos = () => {
    const motoStats = new Map();
    MOCK_VENTES
        .filter(v => v.statut === 'payee' || v.statut === 'en_leasing')
        .forEach(v => {
        const key = v.motoId;
        if (!motoStats.has(key)) {
            motoStats.set(key, { quantite: 0, ca: 0 });
        }
        const stat = motoStats.get(key);
        stat.quantite += 1;
        stat.ca += v.montant;
    });
    return Array.from(motoStats.entries())
        .map(([id, data]) => ({
        id,
        modele: MOCK_MOTOS.find(m => m.id === id)?.modele || 'Modèle inconnu',
        quantiteVendue: data.quantite,
        ca: data.ca
    }))
        .sort((a, b) => b.quantiteVendue - a.quantiteVendue)
        .slice(0, 5);
};
// Top 5 commerciaux
const getTopCommerciaux = () => {
    const commercialStats = new Map();
    MOCK_VENTES
        .filter(v => v.statut === 'payee' || v.statut === 'en_leasing')
        .forEach(v => {
        const key = v.commercial?.id;
        if (!commercialStats.has(key)) {
            commercialStats.set(key, { ventes: 0, ca: 0 });
        }
        const stat = commercialStats.get(key);
        stat.ventes += 1;
        stat.ca += v.montant;
    });
    return Array.from(commercialStats.entries())
        .map(([id, data]) => ({
        id,
        nom: (v) => v.commercial?.nom, // Utilisé pour récupérer le nom
        ventes: data.ventes,
        ca: data.ca
    }))
        .map(item => {
        // Trouver le vrai nom du commercial
        const vente = MOCK_VENTES.find(v => v.commercial?.id === item.id);
        return {
            ...item,
            nom: vente?.commercial?.nom || 'Commercial inconnu'
        };
    })
        .sort((a, b) => b.ventes - a.ventes)
        .slice(0, 5);
};
// ============================================
// MOCK DASHBOARD STATS
// ============================================
export const MOCK_DASHBOARD_STATS = {
    // Activité commerciale
    chiffreAffaires: calculateChiffreAffaires(),
    chiffreAffairesMois: calculateChiffreAffairesMois(),
    nombreVentes: calculateNombreVentes(),
    nombreVentesMois: calculateNombreVentesMois(),
    evolutionCA: calculateEvolutionCA(),
    evolutionVentes: calculateEvolutionVentes(),
    // Stock
    motosDisponibles: MOCK_MOTOS.filter(m => m.disponible).length,
    motosVendues: MOCK_MOTOS.filter(m => !m.disponible || m.stock === 0).length,
    motosEnStock: MOCK_MOTOS.reduce((total, m) => total + m.stock, 0),
    alertesStockFaible: getAlertesStockFaible(),
    // Leasing
    contratsActifs: MOCK_LEASING.filter(l => l.statut === 'actif').length,
    contratsTotal: MOCK_LEASING.length,
    encaissements: MOCK_LEASING.reduce((total, l) => total + l.montantPaye, 0),
    clientsEnRetard: getClientsEnRetard(),
    // Tendances
    ventesParMois: getVentesParMois(),
    topMotos: getTopMotos(),
    topCommerciaux: getTopCommerciaux(),
};
// ============================================
// VALEURS STATIQUES (pour affichage direct sans calcul)
// ============================================
export const MOCK_DASHBOARD_STATS_STATIC = {
    // Activité commerciale
    chiffreAffaires: 32450000,
    chiffreAffairesMois: 4200000,
    nombreVentes: 66,
    nombreVentesMois: 6,
    evolutionCA: 12.5,
    evolutionVentes: 8.3,
    // Stock
    motosDisponibles: 24,
    motosVendues: 6,
    motosEnStock: 132,
    alertesStockFaible: [
        { id: 'm2', modele: 'EVAME 150 Sport (Noir)', stock: 3, seuil: 3 },
        { id: 'm4', modele: 'EVAME 200 Pro (Blanc)', stock: 2, seuil: 3 },
        { id: 'm6', modele: 'EVAME 80 Junior (Rouge)', stock: 1, seuil: 3 },
        { id: 'm11', modele: 'EVAME 200 Pro (Noir)', stock: 2, seuil: 3 },
        { id: 'm14', modele: 'EVAME 250 Elite (Noir)', stock: 1, seuil: 3 },
        { id: 'm20', modele: 'EVAME 175 Touring (Bleu Marine)', stock: 0, seuil: 3 },
        { id: 'm24', modele: 'EVAME 300 Maxi (Argent)', stock: 0, seuil: 3 },
    ],
    // Leasing
    contratsActifs: 12,
    contratsTotal: 15,
    encaissements: 2200000,
    clientsEnRetard: [
        { id: 'c2', nom: 'AGBA Kossi', montantDu: 400000, joursRetard: 28 },
        { id: 'c15', nom: 'KUEVI Mawuena', montantDu: 310000, joursRetard: 31 },
        { id: 'c45', nom: 'KOMIVI Akossiwa', montantDu: 205000, joursRetard: 56 },
    ],
    // Tendances - Ventes par mois (derniers 12 mois)
    ventesParMois: [
        { mois: 'Jul 2025', ventes: 0, ca: 0 },
        { mois: 'Aoû 2025', ventes: 0, ca: 0 },
        { mois: 'Sep 2025', ventes: 0, ca: 0 },
        { mois: 'Oct 2025', ventes: 4, ca: 2070000 },
        { mois: 'Nov 2025', ventes: 5, ca: 2210000 },
        { mois: 'Déc 2025', ventes: 6, ca: 3170000 },
        { mois: 'Jan 2026', ventes: 7, ca: 3560000 },
        { mois: 'Fév 2026', ventes: 7, ca: 3410000 },
        { mois: 'Mar 2026', ventes: 8, ca: 4170000 },
        { mois: 'Avr 2026', ventes: 8, ca: 4060000 },
        { mois: 'Mai 2026', ventes: 9, ca: 5220000 },
        { mois: 'Juin 2026', ventes: 6, ca: 3580000 },
    ],
    // Top 5 motos les plus vendues
    topMotos: [
        { id: 'm1', modele: 'EVAME 125 CC', quantiteVendue: 12, ca: 4560000 },
        { id: 'm2', modele: 'EVAME 150 Sport', quantiteVendue: 8, ca: 4160000 },
        { id: 'm5', modele: 'EVAME 125 Cargo', quantiteVendue: 7, ca: 2940000 },
        { id: 'm16', modele: 'EVAME 110 Eco', quantiteVendue: 6, ca: 1380000 },
        { id: 'm18', modele: 'EVAME 135 Agri', quantiteVendue: 6, ca: 2760000 },
    ],
    // Top 5 commerciaux
    topCommerciaux: [
        { id: 'u1', nom: 'MENSAH Kofi', ventes: 28, ca: 12450000 },
        { id: 'u2', nom: 'ADJOVI Séna', ventes: 22, ca: 11230000 },
        { id: 'u3', nom: 'KPEGLI Kodjo', ventes: 16, ca: 8770000 },
    ],
};
export const MOCK_KPIS = [
    {
        label: 'Chiffre d\'affaires',
        value: `${(MOCK_DASHBOARD_STATS.chiffreAffairesMois / 1000000).toFixed(1)} M`,
        sub: 'Ce mois',
        trend: MOCK_DASHBOARD_STATS.evolutionCA,
        status: MOCK_DASHBOARD_STATS.evolutionCA >= 5 ? 'ok' : MOCK_DASHBOARD_STATS.evolutionCA >= 0 ? 'warning' : 'danger',
        icon: 'TrendingUp',
        accent: '#4F6CF7'
    },
    {
        label: 'Motos vendues',
        value: MOCK_DASHBOARD_STATS.nombreVentesMois,
        sub: 'Ce mois',
        trend: MOCK_DASHBOARD_STATS.evolutionVentes,
        status: MOCK_DASHBOARD_STATS.evolutionVentes >= 5 ? 'ok' : MOCK_DASHBOARD_STATS.evolutionVentes >= 0 ? 'warning' : 'danger',
        icon: 'Bike',
        accent: '#10B981'
    },
    {
        label: 'Panier moyen',
        value: `${(MOCK_DASHBOARD_STATS.chiffreAffairesMois / MOCK_DASHBOARD_STATS.nombreVentesMois / 1000).toFixed(0)} k`,
        sub: 'par vente',
        icon: 'FileSignature',
        accent: '#8B5CF6'
    },
    {
        label: 'Stock disponible',
        value: MOCK_DASHBOARD_STATS.motosDisponibles,
        sub: `${MOCK_DASHBOARD_STATS.motosEnStock} unités en stock`,
        status: MOCK_DASHBOARD_STATS.alertesStockFaible.length > 0 ? 'danger' : 'ok',
        icon: 'Bike',
        accent: '#F59E0B'
    },
    {
        label: 'Contrats Leasing',
        value: MOCK_DASHBOARD_STATS.contratsActifs,
        sub: `${MOCK_DASHBOARD_STATS.contratsTotal} au total`,
        icon: 'FileSignature',
        accent: '#8B5CF6'
    },
    {
        label: 'Encaissements Leasing',
        value: `${(MOCK_DASHBOARD_STATS.encaissements / 1000000).toFixed(1)} M`,
        sub: 'Total encaissé',
        trend: 8.4,
        status: 'ok',
        icon: 'TrendingUp',
        accent: '#10B981'
    }
];
