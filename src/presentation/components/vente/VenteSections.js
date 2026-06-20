import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
export const VenteSection = ({ icon, title, children }) => {
    return (_jsxs("div", { children: [_jsxs("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }, children: [icon, " ", title] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }, children: children })] }));
};
