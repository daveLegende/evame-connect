import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/ui/ErrorPage.tsx
import { RefreshCw } from "lucide-react";
export const ErrorPage = ({ error, onRetry, icon = "😕" }) => {
    return (_jsxs("div", { style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "60vh",
            gap: 16,
            padding: 24,
            textAlign: "center",
        }, children: [_jsx("div", { style: { fontSize: 48, marginBottom: 8 }, children: icon }), _jsx("h2", { style: { color: "var(--text-1)" }, children: "Erreur de chargement" }), _jsx("p", { style: { color: "var(--text-2)", maxWidth: 400 }, children: error }), onRetry && (_jsxs("button", { onClick: onRetry, style: {
                    background: "var(--brand)",
                    color: "white",
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 24px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                }, children: [_jsx(RefreshCw, { size: 16 }), "R\u00E9essayer"] }))] }));
};
