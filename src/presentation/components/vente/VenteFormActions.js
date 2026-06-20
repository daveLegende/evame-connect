import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/vente/VenteFormActions.tsx
import { Save, X, RefreshCw } from "lucide-react";
export const VenteFormActions = ({ onCancel, onSubmit, isLoading = false }) => {
    return (_jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }, children: [_jsxs("button", { type: "button", onClick: onCancel, style: { padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }, children: [_jsx(X, { size: 16, style: { marginRight: 6 } }), " Annuler"] }), _jsxs("button", { type: "submit", disabled: isLoading, style: {
                    padding: "10px 32px",
                    borderRadius: 8,
                    border: "none",
                    background: "var(--brand)",
                    color: "white",
                    cursor: isLoading ? "not-allowed" : "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transition: "all 0.2s",
                    opacity: isLoading ? 0.7 : 1,
                }, onClick: onSubmit, children: [isLoading ? _jsx(RefreshCw, { size: 16, className: "animate-spin" }) : _jsx(Save, { size: 16 }), isLoading ? "Création..." : "Créer la vente"] })] }));
};
