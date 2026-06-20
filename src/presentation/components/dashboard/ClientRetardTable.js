import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Clock } from 'lucide-react';
const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n);
const retardColor = (jours) => {
    if (jours >= 30)
        return "var(--danger)";
    if (jours >= 10)
        return "var(--warning)";
    return "var(--success)";
};
const retardBg = (jours) => {
    if (jours >= 30)
        return "var(--danger-light)";
    if (jours >= 10)
        return "var(--warning-light)";
    return "var(--success-light)";
};
export function ClientRetardTable({ clients, total }) {
    const retardGrave = clients.filter(c => c.joursRetard >= 30).length;
    return (_jsxs("div", { style: {
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-xl, 16px)",
            overflow: "hidden",
        }, children: [_jsxs("div", { style: {
                    padding: "14px 20px",
                    borderBottom: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }, children: [_jsx("p", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: 0 }, children: "Clients en retard" }), _jsxs("span", { style: {
                            background: retardGrave >= 2 ? "var(--danger-light)" : "var(--warning-light)",
                            color: retardGrave >= 2 ? "var(--danger)" : "var(--warning)",
                            fontSize: 11,
                            fontWeight: 700,
                            padding: "3px 9px",
                            borderRadius: 20,
                        }, children: [clients.length, " clients \u00B7 ", fmt(total), " FCFA"] })] }), _jsx("div", { style: { overflowX: "auto" }, children: _jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 12.5 }, children: [_jsx("thead", { children: _jsx("tr", { style: { background: "var(--bg)", borderBottom: "1px solid var(--border)" }, children: ["Client", "Retard", "Montant dû"].map((h) => (_jsx("th", { style: {
                                        padding: "8px 16px",
                                        textAlign: "left",
                                        fontWeight: 600,
                                        color: "var(--text-3)",
                                        fontSize: 11,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.06em",
                                        whiteSpace: "nowrap",
                                    }, children: h }, h))) }) }), _jsx("tbody", { children: clients.sort((a, b) => b.joursRetard - a.joursRetard).map((client, i) => (_jsxs("tr", { style: {
                                    borderBottom: i < clients.length - 1 ? "1px solid var(--border)" : "none",
                                    transition: "background 0.15s",
                                }, onMouseEnter: (e) => (e.currentTarget.style.background = "var(--bg)"), onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"), children: [_jsx("td", { style: { padding: "10px 16px", fontWeight: 500, color: "var(--text-1)" }, children: client.nom }), _jsx("td", { style: { padding: "10px 16px" }, children: _jsxs("span", { style: {
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: 4,
                                                background: retardBg(client.joursRetard),
                                                color: retardColor(client.joursRetard),
                                                borderRadius: 20,
                                                padding: "3px 9px",
                                                fontWeight: 600,
                                                fontSize: 11.5,
                                                whiteSpace: "nowrap",
                                            }, children: [_jsx(Clock, { size: 11 }), client.joursRetard, "j"] }) }), _jsxs("td", { style: {
                                            padding: "10px 16px",
                                            fontWeight: 600,
                                            color: "var(--text-1)",
                                            whiteSpace: "nowrap",
                                        }, children: [fmt(client.montantDu), " FCFA"] })] }, client.id))) })] }) })] }));
}
