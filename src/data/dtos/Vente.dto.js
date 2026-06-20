import { getCommercialById } from "../datasources/mock/commerciauxMock";
export const toVente = (createVente, commercial) => {
    // Récupérer le commercial par son ID si non fourni
    const commercialData = commercial || (createVente.commercialId
        ? getCommercialById(createVente.commercialId)
        : undefined);
    if (!commercialData) {
        throw new Error('Commercial requis pour créer une vente');
    }
    // Calculer le montant net si remise présente
    let montantNet = createVente.montantNet;
    if (createVente.remise && !montantNet) {
        montantNet = createVente.montant * (1 - createVente.remise / 100);
    }
    return {
        id: createVente.id || `v${Date.now()}`, // Générer un ID si non fourni
        clientId: createVente.clientId,
        clientNom: createVente.clientNom,
        clientTel: createVente.clientTel,
        motoId: createVente.motoId,
        motoModele: createVente.motoModele || '', // À enrichir depuis la base de données
        motoMarque: createVente.motoMarque || '',
        montant: createVente.montant,
        modeAchat: createVente.modeAchat,
        modePaiement: createVente.modePaiement,
        statut: createVente.statut || 'en_attente',
        date: createVente.date || new Date().toISOString().split('T')[0],
        commercial: commercialData,
        leasingId: createVente.leasingId,
        remise: createVente.remise,
        montantNet: montantNet || createVente.montant,
        observations: createVente.observations,
    };
};
