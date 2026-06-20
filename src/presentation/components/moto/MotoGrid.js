import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StatusBadge, CategoryBadge } from "./MotoBadges";
import { Bike, Gauge, Tag, Package } from "lucide-react";
export const MotoGrid = ({ motos, onView, formatPrice }) => {
    if (motos.length === 0) {
        return (_jsxs("div", { style: { gridColumn: "1 / -1", textAlign: "center", padding: "48px 16px", color: "var(--text-3)" }, children: [_jsx("div", { style: { fontSize: 40, marginBottom: 8 }, children: "\uD83C\uDFCD\uFE0F" }), _jsx("p", { style: { fontSize: 14, margin: 0 }, children: "Aucune moto trouv\u00E9e" })] }));
    }
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 16 }, children: motos.map((moto) => (_jsxs("div", { style: {
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                overflow: "hidden",
                transition: "all 0.2s",
                cursor: "pointer",
            }, onClick: () => onView(moto), onMouseEnter: (e) => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"; }, onMouseLeave: (e) => { e.currentTarget.style.boxShadow = "none"; }, children: [_jsxs("div", { style: {
                        height: 180,
                        background: "var(--bg)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                    }, children: [moto.image ? (_jsx("img", { src: moto.image, alt: moto.modele, style: { width: "100%", height: "100%", objectFit: "cover" }, onError: (e) => {
                                e.target.src = "https://via.placeholder.com/300x180/4F6CF7/FFFFFF?text=🏍️";
                            } })) : (_jsx(Bike, { size: 64, color: "var(--text-3)" })), _jsx("div", { style: { position: "absolute", top: 8, right: 8 }, children: _jsx(StatusBadge, { disponible: moto.disponible, stock: moto.stock }) }), _jsx("div", { style: { position: "absolute", top: 8, left: 8 }, children: _jsx(CategoryBadge, { category: moto.categorie }) })] }), _jsxs("div", { style: { padding: "16px" }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }, children: [_jsxs("div", { children: [_jsx("h3", { style: { fontSize: 15, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: moto.modele }), _jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: "2px 0 0" }, children: moto.marque })] }), _jsxs("div", { style: { textAlign: "right" }, children: [_jsx("div", { style: { fontWeight: 700, color: "var(--brand)" }, children: formatPrice(moto.prix) }), moto.prixLeasingJour && (_jsxs("div", { style: { fontSize: 10, color: "var(--text-3)" }, children: [formatPrice(moto.prixLeasingJour), "/jour"] }))] })] }), _jsxs("div", { style: {
                                display: "flex",
                                gap: 12,
                                paddingTop: 12,
                                borderTop: "1px solid var(--border)",
                                fontSize: 12,
                                color: "var(--text-2)",
                            }, children: [_jsxs("span", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [_jsx(Gauge, { size: 14 }), " ", moto.cylindree || "N/A", " cc"] }), _jsxs("span", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [_jsx(Tag, { size: 14 }), " ", moto.couleur] }), _jsxs("span", { style: { display: "flex", alignItems: "center", gap: 4, marginLeft: "auto" }, children: [_jsx(Package, { size: 14 }), " ", moto.stock] })] })] })] }, moto.id))) }));
};
