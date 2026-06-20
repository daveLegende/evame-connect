import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/components/VenteBadges.tsx
import { Clock, CheckCircle, XCircle, FileSignature, Banknote, Building2, Smartphone, Receipt } from "lucide-react";
export const StatusBadge = ({ status }) => {
    const config = {
        en_attente: { bg: "var(--warning-light)", color: "var(--warning)", label: "En attente", icon: _jsx(Clock, { size: 12 }) },
        payee: { bg: "var(--success-light)", color: "var(--success)", label: "Payée", icon: _jsx(CheckCircle, { size: 12 }) },
        annulee: { bg: "var(--danger-light)", color: "var(--danger)", label: "Annulée", icon: _jsx(XCircle, { size: 12 }) },
        en_leasing: { bg: "var(--brand-light)", color: "var(--brand)", label: "En leasing", icon: _jsx(FileSignature, { size: 12 }) },
    };
    const style = config[status] || config.en_attente;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: style.bg, color: style.color }, children: [style.icon, style.label] }));
};
export const ModeAchatBadge = ({ mode }) => {
    const config = {
        comptant: { bg: "var(--success-light)", color: "var(--success)", label: "Comptant", icon: _jsx(Banknote, { size: 12 }) },
        leasing: { bg: "var(--brand-light)", color: "var(--brand)", label: "Leasing", icon: _jsx(FileSignature, { size: 12 }) },
    };
    const style = config[mode] || config.comptant;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }, children: [style.icon, style.label] }));
};
export const ModePaiementBadge = ({ mode }) => {
    const config = {
        especes: { bg: "var(--bg)", color: "var(--text-2)", label: "Espèces", icon: _jsx(Banknote, { size: 12 }) },
        virement: { bg: "#D1FAE5", color: "#059669", label: "Virement", icon: _jsx(Building2, { size: 12 }) },
        mobile_money: { bg: "#EDE9FE", color: "#3ab4edff", label: "Mobile Money", icon: _jsx(Smartphone, { size: 10 }), fontSize: 8 }, // ← Texte plus petit
        cheque: { bg: "#FEF3C7", color: "#D97706", label: "Chèque", icon: _jsx(Receipt, { size: 12 }) },
    };
    const style = config[mode] || config.especes;
    const fontSize = style.fontSize || 10;
    return (_jsxs("span", { style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            padding: "2px 8px",
            borderRadius: 12,
            fontSize,
            fontWeight: 600,
            background: style.bg,
            color: style.color,
            whiteSpace: "nowrap",
            letterSpacing: mode === 'mobile_money' ? '0.3px' : 'normal',
        }, children: [style.icon, _jsx("span", { style: { fontSize }, children: style.label })] }));
};
