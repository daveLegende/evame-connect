import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StatusBadge, ClientTypeBadge } from "./ClientBadge";
export const ClientDetailModal = ({ client, onClose }) => {
    if (!client)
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
                    }, children: "\u2715" }), _jsx("div", { style: { marginBottom: 24 }, children: _jsxs("h2", { style: { fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: [client.nom, " ", client.prenom] }) }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [_jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Email" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: client.email })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "T\u00E9l\u00E9phone" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: client.telephone })] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Adresse" }), _jsxs("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: [client.adresse, ", ", client.ville] })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Type" }), _jsx(ClientTypeBadge, { type: client.typeClient })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Statut" }), _jsx(StatusBadge, { status: client.statut })] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Date de cr\u00E9ation" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: new Date(client.dateCreation).toLocaleDateString('fr-FR', {
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric',
                                    }) })] }), client.numeroPiece && (_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Num\u00E9ro de pi\u00E8ce" }), _jsx("p", { style: { fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }, children: client.numeroPiece })] }))] })] }) }));
};
