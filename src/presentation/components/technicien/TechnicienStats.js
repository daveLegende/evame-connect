import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/techniciens/components/TechnicienStats.tsx
import { Users, CheckCircle, Activity, Star } from "lucide-react";
export const TechnicienStats = ({ stats }) => {
    const items = [
        { label: "Total techniciens", value: stats.total, icon: _jsx(Users, { size: 18 }), color: "var(--brand)" },
        { label: "Actifs", value: stats.actifs, icon: _jsx(CheckCircle, { size: 18 }), color: "#2ECC71" },
        { label: "En cours", value: stats.interventionsEnCours, icon: _jsx(Activity, { size: 18 }), color: "#3498DB" },
        { label: "⭐ Satisfaction", value: stats.satisfactionMoyenne.toFixed(1), icon: _jsx(Star, { size: 18 }), color: "#F1C40F" },
    ];
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }, children: items.map((stat, index) => (_jsxs("div", { style: { padding: "16px 20px", background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 24, fontWeight: 700, color: "var(--text-1)" }, children: stat.value }), _jsx("div", { style: { fontSize: 12, color: "var(--text-3)" }, children: stat.label })] }, index))) }));
};
