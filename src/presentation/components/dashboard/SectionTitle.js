import { jsx as _jsx } from "react/jsx-runtime";
export const SectionTitle = ({ children }) => {
    return (_jsx("h2", { style: {
            fontSize: 13,
            fontWeight: 700,
            color: "var(--text-2)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: "0 0 16px",
            display: "flex",
            alignItems: "center",
            gap: 8,
        }, children: children }));
};
