import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/reporting/components/ReportStats.tsx
import { Check, Clock, Eye, Download } from "lucide-react";
export const ReportStats = ({ stats }) => {
    const items = [
        { label: "Générés", value: stats.generated, icon: _jsx(Check, { size: 12, style: { display: "inline", color: "#2ECC71" } }) },
        { label: "En attente", value: stats.pending, icon: _jsx(Clock, { size: 12, style: { display: "inline", color: "#F39C12" } }) },
        { label: "Vues totales", value: stats.views, icon: _jsx(Eye, { size: 12, style: { display: "inline" } }) },
        { label: "Téléchargements", value: stats.downloads, icon: _jsx(Download, { size: 12, style: { display: "inline" } }) },
    ];
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }, children: items.map((item, index) => (_jsxs("div", { style: { padding: "12px 16px", background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 20, fontWeight: 700, color: "var(--text-1)" }, children: item.value }), _jsxs("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: [item.icon, " ", item.label] })] }, index))) }));
};
