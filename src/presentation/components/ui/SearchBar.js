import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/ui/SearchBar.tsx
import { Search, X } from "lucide-react";
export const SearchBar = ({ value, onChange, placeholder = "Rechercher...", onFilterToggle, showFilter, filterCount = 0, }) => {
    return (_jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }, children: [_jsxs("div", { style: {
                    flex: 1,
                    minWidth: 200,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    padding: "0 12px",
                    transition: "all 0.2s",
                }, children: [_jsx(Search, { size: 18, color: "var(--text-3)" }), _jsx("input", { type: "text", placeholder: placeholder, value: value, onChange: (e) => onChange(e.target.value), style: {
                            flex: 1,
                            border: "none",
                            background: "transparent",
                            padding: "8px 0",
                            fontSize: 13,
                            color: "var(--text-1)",
                            outline: "none",
                        } }), value && (_jsx("button", { onClick: () => onChange(""), style: {
                            background: "none",
                            border: "none",
                            color: "var(--text-3)",
                            cursor: "pointer",
                            padding: 4,
                        }, children: _jsx(X, { size: 16 }) }))] }), onFilterToggle && (_jsxs("button", { onClick: onFilterToggle, style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 16px",
                    background: showFilter ? "var(--brand-light)" : "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 500,
                    color: showFilter ? "var(--brand)" : "var(--text-2)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                }, children: [_jsx(Search, { size: 16 }), "Filtres", filterCount > 0 && (_jsx("span", { style: {
                            background: "var(--brand)",
                            color: "white",
                            borderRadius: "50%",
                            width: 18,
                            height: 18,
                            fontSize: 10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }, children: filterCount }))] }))] }));
};
