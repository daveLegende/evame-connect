import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/VenteCreatePage.tsx (version corrigée)
import { useState } from "react";
import { User, Bike, DollarSign, CreditCard, FileSignature, Percent, AlertCircle, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/presentation/stores/authStore";
import { MOCK_CLIENTS } from "@/data/datasources/mock/clientsMock";
import { getCommercialById } from "@/data/datasources/mock/commerciauxMock";
import { MOCK_MOTOS } from "@/data/datasources/mock/motosMock";
import { useVenteForm } from "@/core/hooks/useVenteForm";
import { SearchDropdown } from "@/presentation/components/vente/SearchDropdown";
import { VenteError } from "@/presentation/components/vente/VenteError";
import { VenteFormActions } from "@/presentation/components/vente/VenteFormActions";
import { VenteFormField } from "@/presentation/components/vente/VenteFormField";
import { VentePageHeader } from "@/presentation/components/vente/VentePageHeader";
import { VenteSection } from "@/presentation/components/vente/VenteSections";
import { VenteSummary } from "@/presentation/components/vente/VenteSummary";
export function VenteCreatePage() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { formData, setField, errors, submitError, setSubmitError, handleChange, validate } = useVenteForm();
    const [clientSearch, setClientSearch] = useState("");
    const [motoSearch, setMotoSearch] = useState("");
    const [showClientDropdown, setShowClientDropdown] = useState(false);
    const [showMotoDropdown, setShowMotoDropdown] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    // Filtrer les clients
    const filteredClients = MOCK_CLIENTS.filter((client) => {
        const searchTerm = clientSearch.toLowerCase();
        const fullName = `${client.nom} ${client.prenom} ${client.telephone} ${client.email}`.toLowerCase();
        return fullName.includes(searchTerm) && client.statut !== 'inactif';
    });
    // Filtrer les motos
    const filteredMotos = MOCK_MOTOS.filter((moto) => {
        const searchTerm = motoSearch.toLowerCase();
        const fullName = `${moto.modele} ${moto.marque || ""}`.toLowerCase();
        return fullName.includes(searchTerm) && moto.disponible && moto.stock > 0;
    });
    const handleSelectClient = (client) => {
        setField("clientId", client.id);
        setField("clientNom", `${client.nom} ${client.prenom}`);
        setField("clientTel", client.telephone);
        setClientSearch(`${client.nom} ${client.prenom} (${client.telephone})`);
        setShowClientDropdown(false);
    };
    const handleSelectMoto = (moto) => {
        setField("motoId", moto.id);
        setField("motoModele", moto.modele);
        setField("motoMarque", moto.marque || "");
        setMotoSearch(`${moto.modele} ${moto.marque || ""}`);
        setShowMotoDropdown(false);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate())
            return;
        setIsLoading(true);
        try {
            const commercial = getCommercialById(user?.id || '');
            if (!commercial)
                throw new Error('Commercial non trouvé');
            await new Promise(r => setTimeout(r, 1000));
            navigate("/ventes");
        }
        catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création");
        }
        finally {
            setIsLoading(false);
        }
    };
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsx(VentePageHeader, { onBack: () => navigate("/ventes"), title: "Nouvelle vente", subtitle: "Cr\u00E9ez une nouvelle vente pour un client" }), _jsxs("form", { onSubmit: handleSubmit, style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsx(VenteError, { message: submitError || "" }), _jsxs(VenteSection, { icon: _jsx(User, { size: 18 }), title: "Informations client", children: [_jsx(SearchDropdown, { label: "Rechercher un client", icon: Search, placeholder: "Nom, pr\u00E9nom, t\u00E9l\u00E9phone ou email...", searchValue: clientSearch, setSearchValue: setClientSearch, showDropdown: showClientDropdown, setShowDropdown: setShowClientDropdown, items: filteredClients, onSelect: handleSelectClient, required: true, error: errors.clientId, renderItem: (client) => (_jsxs("div", { children: [_jsxs("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: [client.nom, " ", client.prenom] }), _jsxs("div", { style: { fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }, children: [_jsxs("span", { children: ["\uD83D\uDCF1 ", client.telephone] }), _jsxs("span", { children: ["\u2709\uFE0F ", client.email] }), _jsxs("span", { children: ["\uD83D\uDCCD ", client.ville] })] }), _jsx("div", { style: { fontSize: 11, marginTop: 2 }, children: _jsx("span", { style: { color: client.statut === 'actif' ? "var(--success)" : "var(--danger)" }, children: client.statut === 'actif' ? '✅ Actif' : '❌ Inactif' }) })] })) }), formData.clientId && (_jsx("div", { style: {
                                    gridColumn: "span 2",
                                    background: "var(--bg)",
                                    borderRadius: 8,
                                    padding: "12px 16px",
                                    border: "1px solid var(--border)",
                                }, children: _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [_jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Client s\u00E9lectionn\u00E9" }), _jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: formData.clientNom })] }), _jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "T\u00E9l\u00E9phone" }), _jsx("div", { style: { fontWeight: 500, color: "var(--text-1)" }, children: formData.clientTel })] }), _jsx("button", { type: "button", onClick: () => {
                                                setField("clientId", "");
                                                setField("clientNom", "");
                                                setField("clientTel", "");
                                                setClientSearch("");
                                            }, style: {
                                                padding: "4px 12px",
                                                borderRadius: 4,
                                                border: "1px solid var(--danger)",
                                                background: "transparent",
                                                color: "var(--danger)",
                                                fontSize: 11,
                                                cursor: "pointer",
                                            }, children: "Changer" })] }) }))] }), _jsxs(VenteSection, { icon: _jsx(Bike, { size: 18 }), title: "Informations moto", children: [_jsx(SearchDropdown, { label: "Rechercher une moto", icon: Search, placeholder: "Mod\u00E8le, marque...", searchValue: motoSearch, setSearchValue: setMotoSearch, showDropdown: showMotoDropdown, setShowDropdown: setShowMotoDropdown, items: filteredMotos, onSelect: handleSelectMoto, required: true, error: errors.motoId, renderItem: (moto) => (_jsxs("div", { children: [_jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: moto.modele }), _jsxs("div", { style: { fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }, children: [_jsxs("span", { children: ["\uD83C\uDFF7\uFE0F ", moto.marque] }), _jsxs("span", { children: ["\uD83D\uDCB0 ", moto.prix?.toLocaleString(), " FCFA"] }), _jsxs("span", { children: ["\uD83D\uDCE6 Stock: ", moto.stock] })] })] })) }), formData.motoId && (_jsx("div", { style: {
                                    gridColumn: "span 2",
                                    background: "var(--bg)",
                                    borderRadius: 8,
                                    padding: "12px 16px",
                                    border: "1px solid var(--border)",
                                }, children: _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [_jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Moto s\u00E9lectionn\u00E9e" }), _jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: formData.motoModele })] }), _jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Marque" }), _jsx("div", { style: { fontWeight: 500, color: "var(--text-1)" }, children: formData.motoMarque })] }), _jsx("button", { type: "button", onClick: () => {
                                                setField("motoId", "");
                                                setField("motoModele", "");
                                                setField("motoMarque", "");
                                                setMotoSearch("");
                                            }, style: {
                                                padding: "4px 12px",
                                                borderRadius: 4,
                                                border: "1px solid var(--danger)",
                                                background: "transparent",
                                                color: "var(--danger)",
                                                fontSize: 11,
                                                cursor: "pointer",
                                            }, children: "Changer" })] }) }))] }), _jsxs("div", { children: [_jsxs("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(DollarSign, { size: 18 }), " D\u00E9tails de la vente"] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }, children: [_jsx(VenteFormField, { label: "Montant (FCFA)", icon: DollarSign, type: "number", name: "montant", value: formData.montant, onChange: handleChange, placeholder: "0", required: true, error: errors.montant }), _jsx(VenteFormField, { label: "Mode d'achat", icon: FileSignature, type: "select", name: "modeAchat", value: formData.modeAchat, onChange: handleChange, required: true, error: errors.modeAchat, options: [
                                            { value: "comptant", label: "💰 Comptant" },
                                            { value: "leasing", label: "📄 Leasing" }
                                        ] }), _jsx(VenteFormField, { label: "Mode de paiement", icon: CreditCard, type: "select", name: "modePaiement", value: formData.modePaiement, onChange: handleChange, required: true, error: errors.modePaiement, options: [
                                            { value: "especes", label: "💵 Espèces" },
                                            { value: "virement", label: "🏦 Virement" },
                                            { value: "mobile_money", label: "📱 Mobile Money" },
                                            { value: "cheque", label: "📝 Chèque" },
                                        ] }), _jsx(VenteFormField, { label: "Remise (%)", icon: Percent, type: "number", name: "remise", value: formData.remise, onChange: handleChange, placeholder: "0", min: "0", max: "100" }), _jsx("div", { style: { gridColumn: "span 2" }, children: _jsx(VenteFormField, { label: "Observations", icon: AlertCircle, type: "text", name: "observations", value: formData.observations, onChange: handleChange, placeholder: "Informations compl\u00E9mentaires..." }) })] })] }), _jsx(VenteSummary, { montant: formData.montant, remise: formData.remise, modeAchat: formData.modeAchat, modePaiement: formData.modePaiement }), _jsx(VenteFormActions, { onCancel: () => navigate("/ventes"), onSubmit: handleSubmit, isLoading: isLoading })] })] }));
}
export default VenteCreatePage;
