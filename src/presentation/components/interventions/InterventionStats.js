import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/interventions/components/InterventionStats.tsx
import { ToolCase, Clock, Activity, CheckCircle, Zap, Flag, CheckSquare, Timer } from "lucide-react";
export const InterventionStats = ({ stats }) => {
    const items = [
        { label: "Total", value: stats.total, icon: _jsx(ToolCase, { size: 18 }), color: "var(--brand)" },
        { label: "Nouvelles", value: stats.nouvelles, icon: _jsx(Clock, { size: 18 }), color: "var(--brand)" },
        { label: "En traitement", value: stats.enTraitement, icon: _jsx(Activity, { size: 18 }), color: "var(--warning)" },
        { label: "Terminées", value: stats.terminees, icon: _jsx(CheckCircle, { size: 18 }), color: "var(--success)" },
        { label: "Urgentes", value: stats.urgentes, icon: _jsx(Zap, { size: 18 }), color: "var(--danger)" },
        { label: "Haute priorité", value: stats.hautePriorite, icon: _jsx(Flag, { size: 18 }), color: "var(--danger)" },
        { label: "Taux résolution", value: `${stats.tauxResolution}%`, icon: _jsx(CheckSquare, { size: 18 }), color: "var(--success)" },
        { label: "Temps moyen", value: `${Math.round(stats.tempsMoyen)}j`, icon: _jsx(Timer, { size: 18 }), color: "var(--purple)" },
    ];
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12 }, children: items.map((stat, index) => (_jsxs("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }, children: [_jsx("div", { style: { width: 36, height: 36, borderRadius: 8, background: `${stat.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: stat.color }, children: stat.icon }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 16, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: stat.value }), _jsx("p", { style: { fontSize: 10, color: "var(--text-3)", margin: 0 }, children: stat.label })] })] }, index))) }));
};
