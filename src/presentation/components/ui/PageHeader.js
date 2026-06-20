import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { RefreshCw } from "lucide-react";
export const PageHeader = ({ title, subtitle, actions, onRefresh, isLoading }) => {
    return (_jsxs("div", { style: {
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
        }, children: [_jsxs("div", { children: [_jsx("h1", { style: { fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: title }), subtitle && (_jsx("p", { style: { fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }, children: subtitle }))] }), _jsxs("div", { style: { display: "flex", gap: 10, flexWrap: "wrap" }, children: [onRefresh && (_jsxs("button", { onClick: onRefresh, style: {
                            background: "var(--surface)",
                            border: "1px solid var(--border)",
                            borderRadius: 8,
                            padding: "8px 16px",
                            fontSize: 13,
                            fontWeight: 500,
                            color: "var(--text-2)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            transition: "all 0.2s",
                        }, children: [_jsx(RefreshCw, { size: 16, className: isLoading ? "animate-spin" : "" }), "Actualiser"] })), actions] })] }));
};
