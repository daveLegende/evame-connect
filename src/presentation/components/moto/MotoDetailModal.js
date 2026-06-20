import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StatusBadge, CategoryBadge } from "./MotoBadges";
import { Bike, X } from "lucide-react";
export const MotoDetailModal = ({ moto, onClose, formatPrice }) => {
    if (!moto)
        return null;
    return (_jsx("div", { style: {
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 20,
        }, onClick: onClose, children: _jsxs("div", { style: {
                background: "var(--surface)",
                borderRadius: 16,
                padding: 32,
                maxWidth: 500,
                width: "100%",
                maxHeight: "80vh",
                overflow: "auto",
                position: "relative",
            }, onClick: (e) => e.stopPropagation(), children: [_jsx("button", { onClick: onClose, style: {
                        position: "absolute",
                        top: 16,
                        right: 16,
                        background: "none",
                        border: "none",
                        fontSize: 20,
                        color: "var(--text-3)",
                        cursor: "pointer",
                    }, children: _jsx(X, { size: 24 }) }), _jsx("div", { style: {
                        width: "100%",
                        height: 200,
                        borderRadius: 12,
                        overflow: "hidden",
                        background: "var(--bg)",
                        marginBottom: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }, children: moto.image ? (_jsx("img", { src: moto.image, alt: moto.modele, style: { width: "100%", height: "100%", objectFit: "cover" }, onError: (e) => {
                            e.target.src = "https://via.placeholder.com/500x200/4F6CF7/FFFFFF?text=🏍️";
                        } })) : (_jsx(Bike, { size: 80, color: "var(--text-3)" })) }), _jsxs("div", { style: { marginBottom: 24 }, children: [_jsx("h2", { style: { fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: moto.modele }), _jsx("p", { style: { fontSize: 14, color: "var(--text-3)", margin: "4px 0 0" }, children: moto.marque })] }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [_jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Prix" }), _jsx("p", { style: { fontSize: 16, fontWeight: 700, color: "var(--brand)", margin: "2px 0 0" }, children: formatPrice(moto.prix) })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Prix Leasing / Jour" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: moto.prixLeasingJour ? formatPrice(moto.prixLeasingJour) : "N/A" })] })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Cylindr\u00E9e" }), _jsxs("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: [moto.cylindree || "N/A", " cc"] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Ann\u00E9e" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: moto.annee || "N/A" })] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Couleur" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: moto.couleur })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Stock" }), _jsxs("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: [moto.stock, " unit\u00E9s"] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Cat\u00E9gorie" }), _jsx(CategoryBadge, { category: moto.categorie })] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Statut" }), _jsx(StatusBadge, { disponible: moto.disponible, stock: moto.stock })] }), moto.dateAjout && (_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Date d'ajout" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: new Date(moto.dateAjout).toLocaleDateString('fr-FR', {
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric',
                                    }) })] }))] })] }) }));
};
