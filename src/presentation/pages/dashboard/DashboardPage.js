import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/dashboard/DashboardPage.tsx (version finale)
import { useEffect, useMemo } from "react";
import { TrendingUp, Bike, FileSignature, AlertTriangle, RefreshCw, Users, Store } from "lucide-react";
import { useDashboardStore } from "@/presentation/stores/dashboardStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { KpiCard } from "@/presentation/components/dashboard/KpiCard";
import { SectionTitle } from "@/presentation/components/dashboard/SectionTitle";
import { RevenueChart } from "@/presentation/components/dashboard/RevenueChart";
import { TopItems } from "@/presentation/components/dashboard/TopItem";
import { DelayedClientsTable } from "@/presentation/components/dashboard/DelayedClientsTable";
import { prepareDashboardData, getStockStatus, fmtCA, fmt, retardColor, retardBg } from "@/core/helpers/DashboardHelpers";
export function DashboardPage() {
    const { stats, isLoading, isLoadingStats, isLoadingKPIs, error, lastUpdated, refreshDashboard } = useDashboardStore();
    useEffect(() => { refreshDashboard(); }, []);
    const data = useMemo(() => prepareDashboardData(stats), [stats]);
    const stockInfo = useMemo(() => getStockStatus(data?.alertesStockFaible || []), [data]);
    if (isLoading && !stats)
        return _jsx(LoadingPage, { message: "Chargement du tableau de bord..." });
    if (error)
        return _jsx(ErrorPage, { error: error, onRetry: refreshDashboard });
    if (!data || !stats)
        return _jsx("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", color: "var(--text-2)" }, children: "Aucune donn\u00E9e disponible" });
    const totalRetard = data.clientsEnRetard.reduce((s, c) => s + c.montantDu, 0);
    const retardGrave = data.clientsEnRetard.filter((c) => c.joursRetard >= 30).length;
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }, children: [_jsxs("div", { children: [_jsxs("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0, marginBottom: 4 }, children: [lastUpdated || "Mise à jour en cours...", (isLoadingStats || isLoadingKPIs) && (_jsxs("span", { style: { marginLeft: 8, color: "var(--brand)" }, children: ["\u00B7 ", _jsx(RefreshCw, { size: 12, className: "animate-spin", style: { display: "inline" } })] }))] }), _jsx("h1", { style: { fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: "Vue d'ensemble" })] }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsxs("button", { onClick: refreshDashboard, disabled: isLoadingStats || isLoadingKPIs, style: {
                                    background: "var(--surface)",
                                    border: "1px solid var(--border)",
                                    borderRadius: 8,
                                    padding: "6px 14px",
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: "var(--text-2)",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                    transition: "all 0.2s",
                                }, children: [_jsx(RefreshCw, { size: 14, className: isLoadingStats || isLoadingKPIs ? "animate-spin" : "" }), "Rafra\u00EEchir"] }), _jsxs("div", { style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                    background: "var(--success-light)",
                                    color: "var(--success)",
                                    borderRadius: 20,
                                    padding: "5px 12px",
                                    fontSize: 12,
                                    fontWeight: 600,
                                }, children: [_jsx("div", { style: { width: 6, height: 6, borderRadius: "50%", background: "var(--success)" } }), "Donn\u00E9es en direct"] })] })] }), _jsxs("section", { children: [_jsxs(SectionTitle, { children: [_jsx(TrendingUp, { size: 15, color: "var(--brand)" }), " Activit\u00E9 commerciale"] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 20 }, children: [_jsx(KpiCard, { label: "Chiffre d'affaires", value: `${fmtCA(data.chiffreAffairesMois)} FCFA`, sub: "Ce mois", trend: data.evolutionCA, icon: _jsx(TrendingUp, { size: 18 }), accent: "#4F6CF7" }), _jsx(KpiCard, { label: "Motos vendues", value: data.nombreVentesMois, sub: "Ce mois", trend: data.evolutionVentes, icon: _jsx(Bike, { size: 18 }), accent: "#10B981" }), _jsx(KpiCard, { label: "Panier moyen", value: `${fmtCA(data.panierMoyen)} FCFA`, sub: "par vente", icon: _jsx(FileSignature, { size: 18 }), accent: "#8B5CF6" })] }), _jsxs("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl, 16px)", padding: "20px 24px" }, children: [_jsx("p", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: "0 0 16px" }, children: "\u00C9volution mensuelle \u2014 CA & ventes" }), _jsx(RevenueChart, { data: data.ventesParMois })] })] }), _jsxs("section", { children: [_jsxs(SectionTitle, { children: [_jsx(Store, { size: 15, color: "var(--brand)" }), " Top 5 motos les plus vendues"] }), _jsx(TopItems, { items: data.topMotos, type: "motos", labelKey: "modele", fmtCA: fmtCA })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, alignItems: "start" }, children: [_jsxs("section", { children: [_jsxs(SectionTitle, { children: [_jsx(Bike, { size: 15, color: "var(--brand)" }), " Stock motos"] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }, children: [_jsx(KpiCard, { label: "Disponibles", value: data.motosDisponibles, sub: `${data.motosEnStock} unités en stock`, status: stockInfo.status, icon: _jsx(Bike, { size: 18 }), accent: "#10B981" }), _jsx(KpiCard, { label: "Alertes stock", value: stockInfo.stockCritique, sub: "mod\u00E8les critiques", status: stockInfo.stockCritique > 0 ? "danger" : "ok", icon: _jsx(AlertTriangle, { size: 18 }), accent: "#EF4444" })] }), data.alertesStockFaible.length > 0 && (_jsxs("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl, 16px)", padding: "16px 20px" }, children: [_jsx("p", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px" }, children: "\u26A0\uFE0F Alertes stock faible" }), data.alertesStockFaible.map((alerte) => (_jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }, children: [_jsx("span", { style: { fontSize: 12, color: "var(--text-1)" }, children: alerte.modele }), _jsx("span", { style: { fontSize: 12, fontWeight: 600, color: alerte.stock === 0 ? "var(--danger)" : "var(--warning)" }, children: alerte.stock === 0 ? "Rupture" : `${alerte.stock} unités` })] }, alerte.id)))] }))] }), _jsxs("section", { children: [_jsxs(SectionTitle, { children: [_jsx(FileSignature, { size: 15, color: "var(--brand)" }), " Leasing"] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }, children: [_jsx(KpiCard, { label: "Contrats actifs", value: data.contratsActifs, sub: `${data.contratsTotal} au total`, icon: _jsx(FileSignature, { size: 18 }), accent: "#8B5CF6" }), _jsx(KpiCard, { label: "Encaissements", value: `${fmtCA(data.encaissements)} FCFA`, sub: "Total encaiss\u00E9", icon: _jsx(TrendingUp, { size: 18 }), accent: "#10B981" })] }), _jsx(DelayedClientsTable, { clients: data.clientsEnRetard, totalRetard: totalRetard, retardGrave: retardGrave, fmt: fmt, retardColor: retardColor, retardBg: retardBg })] })] }), _jsxs("section", { children: [_jsxs(SectionTitle, { children: [_jsx(Users, { size: 15, color: "var(--brand)" }), " Top 5 commerciaux"] }), _jsx(TopItems, { items: data.topCommerciaux, type: "commerciaux", labelKey: "nom", fmtCA: fmtCA })] }), _jsx("style", { children: `
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
        @media (max-width: 640px) { .dashboard-root { padding: 16px !important; } }
      ` })] }));
}
export default DashboardPage;
