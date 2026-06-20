// Helpers
export const fmt = (n) => new Intl.NumberFormat("fr-FR").format(n);
export const fmtCA = (n) => {
    if (n >= 1000000)
        return `${(n / 1000000).toFixed(1)} M`;
    if (n >= 1000)
        return `${(n / 1000).toFixed(0)} k`;
    return String(n);
};
export const retardColor = (jours) => {
    if (jours >= 30)
        return "var(--danger)";
    if (jours >= 10)
        return "var(--warning)";
    return "var(--success)";
};
export const retardBg = (jours) => {
    if (jours >= 30)
        return "var(--danger-light)";
    if (jours >= 10)
        return "var(--warning-light)";
    return "var(--success-light)";
};
export const prepareDashboardData = (stats) => {
    if (!stats)
        return null;
    return {
        chiffreAffairesMois: stats.chiffreAffairesMois || 0,
        nombreVentesMois: stats.nombreVentesMois || 0,
        panierMoyen: stats.nombreVentesMois > 0
            ? Math.round(stats.chiffreAffairesMois / stats.nombreVentesMois)
            : 0,
        evolutionCA: stats.evolutionCA || 0,
        evolutionVentes: stats.evolutionVentes || 0,
        motosDisponibles: stats.motosDisponibles || 0,
        motosEnStock: stats.motosEnStock || 0,
        alertesStockFaible: stats.alertesStockFaible || [],
        contratsActifs: stats.contratsActifs || 0,
        contratsTotal: stats.contratsTotal || 0,
        encaissements: stats.encaissements || 0,
        clientsEnRetard: stats.clientsEnRetard || [],
        ventesParMois: stats.ventesParMois || [],
        topMotos: stats.topMotos || [],
        topCommerciaux: stats.topCommerciaux || [],
    };
};
export const getStockStatus = (alertes) => {
    const stockCritique = alertes.filter((a) => a.stock <= 3).length;
    return {
        stockCritique,
        status: stockCritique >= 3 ? "danger" : stockCritique >= 1 ? "warning" : "ok",
    };
};
