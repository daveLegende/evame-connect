import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const TopItems = ({ items, type, labelKey, fmtCA }) => {
    if (!items || items.length === 0) {
        return _jsx("div", { style: { textAlign: "center", padding: 20, color: "var(--text-3)" }, children: "Aucune donn\u00E9e disponible" });
    }
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }, children: items.map((item, index) => {
            const label = item[labelKey];
            const isMoto = type === 'motos';
            const count = isMoto ? item.quantiteVendue : item.ventes;
            return (_jsxs("div", { style: {
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                }, children: [_jsxs("div", { style: {
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: index === 0 ? "var(--brand)" : "var(--brand-light)",
                            color: index === 0 ? "white" : "var(--brand)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: 14,
                        }, children: ["#", index + 1] }), _jsxs("div", { style: { flex: 1 }, children: [_jsx("p", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: 0 }, children: label }), _jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: isMoto
                                    ? `${count} vendues · ${fmtCA(item.ca)} FCFA`
                                    : `${count} ventes · ${fmtCA(item.ca)} FCFA` })] }), index === 0 && (_jsx("div", { style: {
                            fontSize: 11,
                            fontWeight: 700,
                            color: "var(--brand)",
                            background: "var(--brand-light)",
                            padding: "2px 10px",
                            borderRadius: 12,
                        }, children: "\uD83C\uDFC6 Top" }))] }, item.id));
        }) }));
};
