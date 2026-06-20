import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const VenteFormField = ({ label, icon: Icon, type = "text", name, value, onChange, placeholder, required = false, error, disabled = false, options, children, min, max }) => {
    return (_jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [_jsxs("label", { style: { fontSize: 12, fontWeight: 600, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 6 }, children: [Icon && _jsx(Icon, { size: 14 }), label, required && _jsx("span", { style: { color: "var(--danger)" }, children: "*" })] }), type === "select" ? (_jsxs("select", { name: name, value: value, onChange: onChange, disabled: disabled, style: {
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
                    background: disabled ? "var(--bg)" : "var(--surface)",
                    color: "var(--text-1)",
                    fontSize: 13,
                    outline: "none",
                    transition: "all 0.2s",
                    width: "100%",
                    cursor: disabled ? "not-allowed" : "pointer",
                }, children: [_jsx("option", { value: "", children: "S\u00E9lectionner..." }), options?.map((opt) => (_jsx("option", { value: opt.value, children: opt.label }, opt.value)))] })) : (_jsx("input", { type: type, name: name, value: value, onChange: onChange, placeholder: placeholder, disabled: disabled, style: {
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
                    background: disabled ? "var(--bg)" : "var(--surface)",
                    color: "var(--text-1)",
                    fontSize: 13,
                    outline: "none",
                    transition: "all 0.2s",
                    width: "100%",
                    cursor: disabled ? "not-allowed" : "text",
                } })), error && _jsx("span", { style: { fontSize: 11, color: "var(--danger)" }, children: error }), children] }));
};
