import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/interventions/components/InterventionBadges.tsx
import { Clock, Activity, CheckCircle, XCircle, Wrench, Settings, CheckSquare, Zap, Flag } from "lucide-react";
export const StatusBadge = ({ status }) => {
    const config = {
        nouvelle: { bg: "var(--brand-light)", color: "var(--brand)", label: "Nouvelle", icon: _jsx(Clock, { size: 12 }) },
        en_traitement: { bg: "var(--warning-light)", color: "var(--warning)", label: "En traitement", icon: _jsx(Activity, { size: 12 }) },
        terminee: { bg: "var(--success-light)", color: "var(--success)", label: "Terminée", icon: _jsx(CheckCircle, { size: 12 }) },
        annulee: { bg: "var(--danger-light)", color: "var(--danger)", label: "Annulée", icon: _jsx(XCircle, { size: 12 }) },
    };
    const style = config[status] || config.nouvelle;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: style.bg, color: style.color }, children: [style.icon, style.label] }));
};
export const TypeBadge = ({ type }) => {
    const config = {
        maintenance: { bg: "var(--brand-light)", color: "var(--brand)", label: "Maintenance", icon: _jsx(Settings, { size: 12 }) },
        reparation: { bg: "#FEF3C7", color: "#D97706", label: "Réparation", icon: _jsx(Wrench, { size: 12 }) },
        revision: { bg: "#D1FAE5", color: "#059669", label: "Révision", icon: _jsx(CheckSquare, { size: 12 }) },
        urgence: { bg: "#FEE2E2", color: "#DC2626", label: "Urgence", icon: _jsx(Zap, { size: 12 }) },
    };
    const style = config[type] || config.maintenance;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }, children: [style.icon, style.label] }));
};
export const PriorityBadge = ({ priority }) => {
    if (!priority)
        return null;
    const config = {
        basse: { bg: "var(--bg)", color: "var(--text-3)", label: "Basse" },
        moyenne: { bg: "var(--warning-light)", color: "var(--warning)", label: "Moyenne" },
        haute: { bg: "var(--danger-light)", color: "var(--danger)", label: "Haute" },
    };
    const style = config[priority];
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }, children: [_jsx(Flag, { size: 12 }), style.label] }));
};
