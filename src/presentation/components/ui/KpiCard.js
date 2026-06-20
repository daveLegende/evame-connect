import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const COLORS = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    red: 'bg-red-50 border-red-200 text-red-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
};
export const KpiCard = ({ title, value, subtitle, icon, color = 'blue' }) => (_jsxs("div", { className: `rounded-xl border p-5 flex flex-col gap-1 ${COLORS[color]}`, children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm font-medium opacity-80", children: title }), icon && _jsx("span", { className: "text-2xl", children: icon })] }), _jsx("div", { className: "text-2xl font-bold", children: value }), subtitle && _jsx("div", { className: "text-xs opacity-70", children: subtitle })] }));
