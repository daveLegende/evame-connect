import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/sav/InterventionCreatePage.tsx
import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, Save, X, User, Bike, AlertCircle, Search, Wrench, Settings, CheckSquare, Zap, Flag, Calendar, FileText, ToolCase, } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/presentation/stores/authStore";
import { useClientStore } from "@/presentation/stores/clientStore";
import { useMotoStore } from "@/presentation/stores/motoStore";
import { useInterventionStore } from "@/presentation/stores/interventionStore";
import { Role } from "@/core/constants/roles";
import { ROUTES } from "@/core/constants/routes";
import { useCommercialStore } from "@/presentation/stores/commerciauxStore";
const FormField = ({ label, icon: Icon, type = "text", name, value, onChange, placeholder, required = false, error, disabled = false, options, rows, min, max, }) => {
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
                }, children: [_jsx("option", { value: "", children: "S\u00E9lectionner..." }), options?.map((opt) => (_jsx("option", { value: opt.value, children: opt.label }, opt.value)))] })) : type === "textarea" ? (_jsx("textarea", { name: name, value: value, onChange: onChange, placeholder: placeholder, disabled: disabled, rows: rows || 3, style: {
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
                    background: disabled ? "var(--bg)" : "var(--surface)",
                    color: "var(--text-1)",
                    fontSize: 13,
                    outline: "none",
                    transition: "all 0.2s",
                    width: "100%",
                    resize: "vertical",
                    fontFamily: "inherit",
                } })) : (_jsx("input", { type: type, name: name, value: value, onChange: onChange, placeholder: placeholder, disabled: disabled, min: min, max: max, style: {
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
                } })), error && _jsx("span", { style: { fontSize: 11, color: "var(--danger)" }, children: error })] }));
};
const SearchDropdown = ({ items, onSelect, renderItem, placeholder = "Rechercher...", searchValue, setSearchValue, showDropdown, setShowDropdown, label, icon: Icon, required = false, error, }) => {
    return (_jsxs("div", { style: { position: "relative" }, children: [_jsx(FormField, { label: label, icon: Icon, value: searchValue, onChange: (e) => {
                    setSearchValue(e.target.value);
                    setShowDropdown(true);
                }, placeholder: placeholder, required: required, error: error }), showDropdown && searchValue.length > 0 && (_jsx("div", { style: {
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    maxHeight: 250,
                    overflowY: "auto",
                    zIndex: 10,
                    marginTop: 4,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }, children: items.length > 0 ? (items.slice(0, 10).map((item) => (_jsx("div", { onClick: () => {
                        onSelect(item);
                        setShowDropdown(false);
                    }, style: {
                        padding: "10px 14px",
                        cursor: "pointer",
                        borderBottom: "1px solid var(--border)",
                        transition: "background 0.15s",
                    }, onMouseEnter: (e) => (e.currentTarget.style.background = "var(--bg)"), onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"), children: renderItem(item) }, item.id)))) : (_jsx("div", { style: { padding: "12px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }, children: "Aucun r\u00E9sultat trouv\u00E9" })) }))] }));
};
const Section = ({ icon, title, children }) => {
    const Icon = icon;
    return (_jsxs("div", { children: [_jsxs("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Icon, { size: 18 }), " ", title] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }, children: children })] }));
};
const TypeBadge = ({ type }) => {
    const config = {
        maintenance: { bg: "var(--brand-light)", color: "var(--brand)", label: "Maintenance", icon: _jsx(Settings, { size: 12 }) },
        reparation: { bg: "#FEF3C7", color: "#D97706", label: "Réparation", icon: _jsx(Wrench, { size: 12 }) },
        revision: { bg: "#D1FAE5", color: "#059669", label: "Révision", icon: _jsx(CheckSquare, { size: 12 }) },
        urgence: { bg: "#FEE2E2", color: "#DC2626", label: "Urgence", icon: _jsx(Zap, { size: 12 }) },
    };
    const style = config[type] || config.maintenance;
    return (_jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }, children: [style.icon, style.label] }));
};
// ─── Page principale ──────────────────────────────────────────────────────────
export function InterventionCreatePage() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { clients, fetchClients, fetchCommercialClients } = useClientStore();
    const { motos, fetchMotos } = useMotoStore();
    const { commercials, fetchCommercials } = useCommercialStore();
    const { createIntervention, isLoading } = useInterventionStore();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    // États de recherche
    const [clientSearch, setClientSearch] = useState("");
    const [motoSearch, setMotoSearch] = useState("");
    const [showClientDropdown, setShowClientDropdown] = useState(false);
    const [showMotoDropdown, setShowMotoDropdown] = useState(false);
    // Formulaire
    const [formData, setFormData] = useState({
        clientId: "",
        clientNom: "",
        clientTel: "",
        motoId: "",
        motoModele: "",
        motoImmatriculation: "",
        type: "",
        statut: "nouvelle",
        priorite: "",
        probleme: "",
        commentaire: "",
        dateFinPrevue: "",
    });
    const [errors, setErrors] = useState({});
    // Chargement des données
    useEffect(() => {
        if (user?.role === Role.COMMERCIAL) {
            fetchCommercialClients(user.id);
        }
        else {
            fetchClients();
        }
        fetchMotos();
        fetchCommercials();
    }, [user]);
    // Récupération du commercial connecté
    const currentCommercial = useMemo(() => {
        if (!user)
            return null;
        return commercials.find(c => c.id === user.id);
    }, [user, commercials]);
    // Filtrage des clients
    const filteredClients = useMemo(() => {
        const searchTerm = clientSearch.toLowerCase();
        return clients.filter((client) => {
            const fullName = `${client.nom} ${client.prenom} ${client.telephone} ${client.email}`.toLowerCase();
            return fullName.includes(searchTerm) && client.statut !== 'inactif';
        });
    }, [clients, clientSearch]);
    // Filtrage des motos disponibles
    const filteredMotos = useMemo(() => {
        const searchTerm = motoSearch.toLowerCase();
        return motos.filter((moto) => {
            const fullName = `${moto.modele} ${moto.marque || ""}`.toLowerCase();
            return fullName.includes(searchTerm) && moto.disponible && moto.stock > 0;
        });
    }, [motos, motoSearch]);
    const handleSelectClient = (client) => {
        setFormData((prev) => ({
            ...prev,
            clientId: client.id,
            clientNom: `${client.nom} ${client.prenom}`,
            clientTel: client.telephone,
        }));
        setClientSearch(`${client.nom} ${client.prenom} (${client.telephone})`);
        setShowClientDropdown(false);
        if (errors.clientId) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.clientId;
                return newErrors;
            });
        }
    };
    const handleSelectMoto = (moto) => {
        setFormData((prev) => ({
            ...prev,
            motoId: moto.id,
            motoModele: moto.modele,
            motoImmatriculation: moto.immatriculation || "",
        }));
        setMotoSearch(`${moto.modele} ${moto.marque || ""}`);
        setShowMotoDropdown(false);
        if (errors.motoId) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.motoId;
                return newErrors;
            });
        }
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
        setSubmitError(null);
    };
    const validate = () => {
        const newErrors = {};
        if (!formData.clientId)
            newErrors.clientId = "Veuillez sélectionner un client";
        if (!formData.motoId)
            newErrors.motoId = "Veuillez sélectionner une moto";
        if (!formData.type)
            newErrors.type = "Veuillez sélectionner le type d'intervention";
        if (!formData.probleme || formData.probleme.trim().length < 3) {
            newErrors.probleme = "Veuillez décrire le problème (minimum 3 caractères)";
        }
        if (!formData.priorite)
            newErrors.priorite = "Veuillez sélectionner la priorité";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate())
            return;
        setIsSubmitting(true);
        setSubmitError(null);
        try {
            const interventionData = {
                id: `int-${Date.now()}`,
                clientId: formData.clientId,
                clientNom: formData.clientNom,
                clientTel: formData.clientTel,
                motoId: formData.motoId,
                motoModele: formData.motoModele,
                motoImmatriculation: formData.motoImmatriculation || undefined,
                type: formData.type,
                statut: 'nouvelle',
                priorite: formData.priorite,
                probleme: formData.probleme.trim(),
                commentaire: formData.commentaire || undefined,
                date: new Date().toISOString().split('T')[0],
                dateFinPrevue: formData.dateFinPrevue || undefined,
                commercial: currentCommercial || undefined,
                technicien: undefined,
                piecesUtilisees: [],
            };
            await createIntervention(interventionData);
            navigate(ROUTES.SAV);
        }
        catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création");
        }
        finally {
            setIsSubmitting(false);
        }
    };
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx("button", { onClick: () => navigate(ROUTES.SAV), style: { padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }, children: _jsx(ArrowLeft, { size: 20 }) }), _jsxs("div", { children: [_jsx("h1", { style: { fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: "Nouvelle intervention" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }, children: "Cr\u00E9ez une nouvelle intervention SAV" })] })] }), _jsxs("div", { style: { display: "flex", gap: 10 }, children: [_jsxs("button", { onClick: () => navigate(ROUTES.SAV), style: { padding: "8px 20px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }, children: [_jsx(X, { size: 16 }), " Annuler"] }), _jsxs("button", { onClick: handleSubmit, disabled: isLoading || isSubmitting, style: { padding: "8px 24px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: (isLoading || isSubmitting) ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: (isLoading || isSubmitting) ? 0.7 : 1 }, children: [(isLoading || isSubmitting) ? (_jsx("div", { style: { width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" } })) : (_jsx(Save, { size: 16 })), (isLoading || isSubmitting) ? "Création..." : "Créer l'intervention"] })] })] }), _jsxs("form", { onSubmit: handleSubmit, style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }, children: [submitError && (_jsxs("div", { style: { padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }, children: [_jsx(AlertCircle, { size: 18 }), " ", submitError] })), _jsxs(Section, { icon: User, title: "Informations client", children: [_jsx(SearchDropdown, { label: "Client", icon: Search, placeholder: "Rechercher un client...", searchValue: clientSearch, setSearchValue: setClientSearch, showDropdown: showClientDropdown, setShowDropdown: setShowClientDropdown, items: filteredClients, onSelect: handleSelectClient, required: true, error: errors.clientId, renderItem: (client) => (_jsxs("div", { children: [_jsxs("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: [client.nom, " ", client.prenom] }), _jsxs("div", { style: { fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }, children: [_jsxs("span", { children: ["\uD83D\uDCF1 ", client.telephone] }), _jsxs("span", { children: ["\uD83D\uDCCD ", client.ville] })] })] })) }), formData.clientId && (_jsx("div", { style: { gridColumn: "span 2", background: "var(--bg)", borderRadius: 8, padding: "12px 16px", border: "1px solid var(--border)" }, children: _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [_jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Client s\u00E9lectionn\u00E9" }), _jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: formData.clientNom })] }), _jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "T\u00E9l\u00E9phone" }), _jsx("div", { style: { fontWeight: 500, color: "var(--text-1)" }, children: formData.clientTel })] }), _jsx("button", { type: "button", onClick: () => {
                                                setFormData((prev) => ({ ...prev, clientId: "", clientNom: "", clientTel: "" }));
                                                setClientSearch("");
                                            }, style: { padding: "4px 12px", borderRadius: 4, border: "1px solid var(--danger)", background: "transparent", color: "var(--danger)", fontSize: 11, cursor: "pointer" }, children: "Changer" })] }) }))] }), _jsxs(Section, { icon: Bike, title: "Informations moto", children: [_jsx(SearchDropdown, { label: "Moto", icon: Search, placeholder: "Rechercher une moto...", searchValue: motoSearch, setSearchValue: setMotoSearch, showDropdown: showMotoDropdown, setShowDropdown: setShowMotoDropdown, items: filteredMotos, onSelect: handleSelectMoto, required: true, error: errors.motoId, renderItem: (moto) => (_jsxs("div", { children: [_jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: moto.modele }), _jsxs("div", { style: { fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }, children: [_jsxs("span", { children: ["\uD83C\uDFF7\uFE0F ", moto.marque] }), _jsxs("span", { children: ["\uD83D\uDCB0 ", moto.prix?.toLocaleString(), " FCFA"] }), _jsxs("span", { children: ["\uD83D\uDCE6 Stock: ", moto.stock] })] })] })) }), formData.motoId && (_jsx("div", { style: { gridColumn: "span 2", background: "var(--bg)", borderRadius: 8, padding: "12px 16px", border: "1px solid var(--border)" }, children: _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [_jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Moto s\u00E9lectionn\u00E9e" }), _jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: formData.motoModele })] }), formData.motoImmatriculation && (_jsxs("div", { children: [_jsx("span", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Immatriculation" }), _jsx("div", { style: { fontWeight: 500, color: "var(--text-1)" }, children: formData.motoImmatriculation })] })), _jsx("button", { type: "button", onClick: () => {
                                                setFormData((prev) => ({ ...prev, motoId: "", motoModele: "", motoImmatriculation: "" }));
                                                setMotoSearch("");
                                            }, style: { padding: "4px 12px", borderRadius: 4, border: "1px solid var(--danger)", background: "transparent", color: "var(--danger)", fontSize: 11, cursor: "pointer" }, children: "Changer" })] }) }))] }), _jsxs(Section, { icon: ToolCase, title: "D\u00E9tails de l'intervention", children: [_jsx(FormField, { label: "Type d'intervention", icon: Wrench, type: "select", name: "type", value: formData.type, onChange: handleChange, required: true, error: errors.type, options: [
                                    { value: "maintenance", label: "🔧 Maintenance" },
                                    { value: "reparation", label: "🔨 Réparation" },
                                    { value: "revision", label: "✅ Révision" },
                                    { value: "urgence", label: "⚡ Urgence" },
                                ] }), _jsx(FormField, { label: "Priorit\u00E9", icon: Flag, type: "select", name: "priorite", value: formData.priorite, onChange: handleChange, required: true, error: errors.priorite, options: [
                                    { value: "basse", label: "🟢 Basse" },
                                    { value: "moyenne", label: "🟡 Moyenne" },
                                    { value: "haute", label: "🔴 Haute" },
                                ] }), _jsx("div", { style: { gridColumn: "span 2" }, children: _jsx(FormField, { label: "Description du probl\u00E8me", icon: AlertCircle, type: "textarea", name: "probleme", value: formData.probleme, onChange: handleChange, required: true, error: errors.probleme, placeholder: "D\u00E9crivez le probl\u00E8me rencontr\u00E9...", rows: 3 }) }), _jsx("div", { style: { gridColumn: "span 2" }, children: _jsx(FormField, { label: "Commentaire additionnel", icon: FileText, type: "textarea", name: "commentaire", value: formData.commentaire, onChange: handleChange, placeholder: "Informations compl\u00E9mentaires...", rows: 2 }) }), _jsx(FormField, { label: "Date de fin pr\u00E9vue", icon: Calendar, type: "date", name: "dateFinPrevue", value: formData.dateFinPrevue, onChange: handleChange })] }), (formData.type || formData.priorite || formData.probleme) && (_jsxs("div", { style: { background: "var(--bg)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }, children: [formData.type && (_jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Type" }), _jsx("div", { style: { marginTop: 4 }, children: _jsx(TypeBadge, { type: formData.type }) })] })), formData.priorite && (_jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Priorit\u00E9" }), _jsxs("p", { style: { fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: formData.priorite === "haute" ? "var(--danger)" : formData.priorite === "moyenne" ? "var(--warning)" : "var(--text-3)" }, children: [formData.priorite === "haute" && "🔴 Haute", formData.priorite === "moyenne" && "🟡 Moyenne", formData.priorite === "basse" && "🟢 Basse"] })] })), formData.dateFinPrevue && (_jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Date fin pr\u00E9vue" }), _jsx("p", { style: { fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: "var(--text-1)" }, children: new Date(formData.dateFinPrevue).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) })] })), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Statut" }), _jsx("p", { style: { fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: "var(--brand)" }, children: "\uD83C\uDD95 Nouvelle" })] })] })), _jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }, children: [_jsx("button", { type: "button", onClick: () => navigate(ROUTES.SAV), style: { padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }, children: "Annuler" }), _jsxs("button", { type: "submit", disabled: isLoading || isSubmitting, style: { padding: "10px 32px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: (isLoading || isSubmitting) ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: (isLoading || isSubmitting) ? 0.7 : 1 }, children: [(isLoading || isSubmitting) ? (_jsx("div", { style: { width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" } })) : (_jsx(Save, { size: 16 })), (isLoading || isSubmitting) ? "Création..." : "Créer l'intervention"] })] })] }), _jsx("style", { children: `
        @keyframes spin { to { transform: rotate(360deg); } }
      ` })] }));
}
export default InterventionCreatePage;
