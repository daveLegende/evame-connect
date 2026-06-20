import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/commerciaux/components/CommercialBadges.tsx
export const StatusBadge = ({ actif }) => {
    if (actif) {
        return (_jsxs("span", { style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "2px 10px",
                borderRadius: 12,
                fontSize: 10,
                fontWeight: 600,
                background: "#2ECC7115",
                color: "#2ECC71",
            }, children: [_jsx("span", { style: { width: 6, height: 6, borderRadius: "50%", background: "#2ECC71" } }), "Actif"] }));
    }
    return (_jsxs("span", { style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 10px",
            borderRadius: 12,
            fontSize: 10,
            fontWeight: 600,
            background: "#E74C3C15",
            color: "#E74C3C",
        }, children: [_jsx("span", { style: { width: 6, height: 6, borderRadius: "50%", background: "#E74C3C" } }), "Inactif"] }));
};
