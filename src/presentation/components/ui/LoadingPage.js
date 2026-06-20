import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/ui/LoadingPage.tsx
import { RefreshCw } from "lucide-react";
export const LoadingPage = ({ message = "Chargement..." }) => {
    return (_jsxs("div", { style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "60vh",
            gap: 16,
        }, children: [_jsx(RefreshCw, { size: 32, className: "animate-spin", style: { color: "var(--brand)" } }), _jsx("p", { style: { color: "var(--text-2)" }, children: message })] }));
};
