import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/clients/components/ClientBadges.tsx
import { User, Building2 } from "lucide-react";
export const StatusBadge = ({ status }) => {
    if (!status || status === 'actif') {
        return (_jsxs("span", { style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "4px 12px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 600,
                background: "var(--success-light)",
                color: "var(--success)",
            }, children: [_jsx("span", { style: { width: 6, height: 6, borderRadius: "50%", background: "var(--success)" } }), "Actif"] }));
    }
    return (_jsxs("span", { style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "4px 12px",
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 600,
            background: "var(--danger-light)",
            color: "var(--danger)",
        }, children: [_jsx("span", { style: { width: 6, height: 6, borderRadius: "50%", background: "var(--danger)" } }), "Inactif"] }));
};
export const ClientTypeBadge = ({ type }) => {
    if (type === 'entreprise') {
        return (_jsxs("span", { style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "2px 10px",
                borderRadius: 12,
                fontSize: 10,
                fontWeight: 600,
                background: "var(--brand-light)",
                color: "var(--brand)",
            }, children: [_jsx(Building2, { size: 12 }), "Entreprise"] }));
    }
    return (_jsxs("span", { style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 10px",
            borderRadius: 12,
            fontSize: 10,
            fontWeight: 600,
            background: "var(--bg)",
            color: "var(--text-2)",
        }, children: [_jsx(User, { size: 12 }), "Particulier"] }));
};
