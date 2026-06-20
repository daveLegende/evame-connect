import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CheckCircle, XCircle, AlertCircle, Clock, Calendar, CalendarDays } from "lucide-react";
export const formatPrice = (price) => {
    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "XOF",
        maximumFractionDigits: 0,
    }).format(price);
};
export const formatDate = (date) => {
    if (!date)
        return "N/A";
    return new Date(date).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};
export const getDaysRemaining = (contrat) => {
    const start = new Date(contrat.dateDebut);
    const end = new Date(start);
    end.setDate(end.getDate() + contrat.dureeJours);
    const now = new Date();
    return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
};
export const StatusBadge = ({ status }) => {
    const config = {
        actif: { bg: "var(--success-light)", color: "var(--success)", label: "Actif", icon: _jsx(CheckCircle, { size: 12 }) },
        termine: { bg: "var(--bg)", color: "var(--text-3)", label: "Terminé", icon: _jsx(CheckCircle, { size: 12 }) },
        en_retard: { bg: "var(--danger-light)", color: "var(--danger)", label: "En retard", icon: _jsx(AlertCircle, { size: 12 }) },
        resilie: { bg: "var(--warning-light)", color: "var(--warning)", label: "Résilié", icon: _jsx(XCircle, { size: 12 }) },
    };
    const style = config[status] || config.actif;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: style.bg, color: style.color }, children: [style.icon, style.label] }));
};
export const FrequencyBadge = ({ frequency }) => {
    const config = {
        journalier: { label: "Journalier", icon: _jsx(Clock, { size: 12 }) },
        hebdomadaire: { label: "Hebdomadaire", icon: _jsx(CalendarDays, { size: 12 }) },
        mensuel: { label: "Mensuel", icon: _jsx(Calendar, { size: 12 }) },
    };
    const style = config[frequency] || config.mensuel;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: "var(--brand-light)", color: "var(--brand)" }, children: [style.icon, style.label] }));
};
export const ProgressBar = ({ value, max }) => {
    const percentage = Math.min((value / max) * 100, 100);
    const color = percentage >= 80 ? "var(--success)" : percentage >= 50 ? "var(--warning)" : "var(--brand)";
    return (_jsxs("div", { style: { width: 120, height: 6, borderRadius: 3, background: "var(--bg)", overflow: "hidden", position: "relative" }, children: [_jsx("div", { style: { width: `${percentage}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.3s ease" } }), _jsxs("span", { style: { position: "absolute", right: 0, top: -14, fontSize: 9, color: "var(--text-3)", fontWeight: 500 }, children: [Math.round(percentage), "%"] })] }));
};
export const calculateStats = (contrats) => {
    const total = contrats.length;
    const actifs = contrats.filter(c => c.statut === 'actif').length;
    const enRetard = contrats.filter(c => c.statut === 'en_retard').length;
    const termines = contrats.filter(c => c.statut === 'termine').length;
    const resilies = contrats.filter(c => c.statut === 'resilie').length;
    const totalEncaisse = contrats.reduce((sum, c) => sum + c.montantPaye, 0);
    const totalRestant = contrats.reduce((sum, c) => sum + c.resteAPayer, 0);
    const tauxRecouvrement = totalEncaisse + totalRestant > 0 ? (totalEncaisse / (totalEncaisse + totalRestant)) * 100 : 0;
    return { total, actifs, enRetard, termines, resilies, totalEncaisse, totalRestant, tauxRecouvrement };
};
export const filterContrats = (contrats, searchQuery, filters) => {
    let result = contrats;
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        result = result.filter(c => c.clientNom.toLowerCase().includes(q) || c.motoModele.toLowerCase().includes(q) || c.clientTel.includes(q));
    }
    if (filters.statut)
        result = result.filter(c => c.statut === filters.statut);
    if (filters.frequence)
        result = result.filter(c => c.frequence === filters.frequence);
    if (filters.client)
        result = result.filter(c => c.clientNom.toLowerCase().includes(filters.client.toLowerCase()));
    if (filters.moto)
        result = result.filter(c => c.motoModele.toLowerCase().includes(filters.moto.toLowerCase()));
    if (filters.montantMin)
        result = result.filter(c => c.montantTotal >= Number(filters.montantMin));
    if (filters.montantMax)
        result = result.filter(c => c.montantTotal <= Number(filters.montantMax));
    return result.sort((a, b) => new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime());
};
