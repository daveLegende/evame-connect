import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const StatsCards = ({ stats }) => {
    return (_jsx("div", { style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 12,
        }, children: stats.map((stat, index) => (_jsxs("div", { style: {
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: 12,
            }, children: [_jsx("div", { style: {
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: `${stat.color}18`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: stat.color,
                    }, children: stat.icon }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: stat.value }), _jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: stat.label })] })] }, index))) }));
};
