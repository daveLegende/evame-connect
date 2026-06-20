import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ReportTemplates = ({ templates, selectedTemplate, onSelect }) => {
    return (_jsxs("div", { style: { marginBottom: 24 }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }, children: [_jsx("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: 0 }, children: "Mod\u00E8les de rapports" }), _jsx("button", { style: { fontSize: 12, color: "var(--brand)", background: "none", border: "none", cursor: "pointer" }, children: "Voir tous" })] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }, children: templates.map((template) => (_jsxs("button", { onClick: () => onSelect(template.id), style: {
                        padding: "16px",
                        background: selectedTemplate === template.id ? "var(--brand-light)" : "var(--surface)",
                        borderRadius: "var(--radius-md)",
                        border: `2px solid ${selectedTemplate === template.id ? template.color : "var(--border)"}`,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        textAlign: "left",
                    }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }, children: [_jsx("div", { style: { padding: 8, borderRadius: "var(--radius-sm)", background: `${template.color}15`, color: template.color }, children: template.icon }), _jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-1)" }, children: template.name })] }), _jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: "0 0 8px" }, children: template.description }), _jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: template.metrics.map((metric) => (_jsx("span", { style: { fontSize: 9, padding: "2px 6px", borderRadius: 10, background: "var(--surface-2)", color: "var(--text-3)" }, children: metric }, metric))) })] }, template.id))) })] }));
};
