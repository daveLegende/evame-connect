import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/components/VenteError.tsx
import { AlertCircle } from "lucide-react";
export const VenteError = ({ message }) => {
    if (!message)
        return null;
    return (_jsxs("div", { style: { padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }, children: [_jsx(AlertCircle, { size: 18 }), message] }));
};
