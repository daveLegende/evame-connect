import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/components/VentePageHeader.tsx
import { ArrowLeft } from "lucide-react";
export const VentePageHeader = ({ onBack, title, subtitle }) => {
    return (_jsx("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }, children: _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx("button", { onClick: onBack, style: { padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }, children: _jsx(ArrowLeft, { size: 20 }) }), _jsxs("div", { children: [_jsx("h1", { style: { fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: title }), _jsx("p", { style: { fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }, children: subtitle })] })] }) }));
};
