import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/clients/ClientCreatePage.tsx
import { useState } from "react";
import { ArrowLeft, Save, X, User, Mail, Phone, MapPin, Building2, CreditCard, AlertCircle, UserCheck, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useClientStore } from "@/presentation/stores/clientStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { MOCK_COMMERCIAUX } from "@/data/datasources/mock/commerciauxMock";
import { ROUTES } from "@/core/constants/routes";
const FormField = ({ label, icon: Icon, type = "text", name, value, onChange, placeholder, required = false, error, disabled = false, options, rows, }) => {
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
                } })) : (_jsx("input", { type: type, name: name, value: value, onChange: onChange, placeholder: placeholder, disabled: disabled, style: {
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
const Section = ({ icon, title, children }) => {
    const Icon = icon;
    return (_jsxs("div", { children: [_jsxs("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Icon, { size: 18 }), " ", title] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }, children: children })] }));
};
// ─── Page principale ──────────────────────────────────────────────────────────
export const ClientCreatePage = () => {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { createClient } = useClientStore();
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        telephone: "",
        email: "",
        ville: "",
        adresse: "",
        typeClient: "",
        numeroPiece: "",
        statut: "actif",
        commercialId: "",
    });
    const [errors, setErrors] = useState({});
    // Filtrer les commerciaux (pour l'assignation)
    const commerciaux = MOCK_COMMERCIAUX.filter(c => c.actif);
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
        if (!formData.nom.trim())
            newErrors.nom = "Le nom est requis";
        if (!formData.prenom.trim())
            newErrors.prenom = "Le prénom est requis";
        if (!formData.telephone.trim())
            newErrors.telephone = "Le téléphone est requis";
        if (!formData.email.trim())
            newErrors.email = "L'email est requis";
        if (!formData.ville.trim())
            newErrors.ville = "La ville est requise";
        if (!formData.typeClient)
            newErrors.typeClient = "Veuillez sélectionner le type de client";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate())
            return;
        setIsLoading(true);
        setSubmitError(null);
        try {
            const clientData = {
                id: `c${Date.now()}`,
                nom: formData.nom.trim(),
                prenom: formData.prenom.trim(),
                telephone: formData.telephone.trim(),
                email: formData.email.trim(),
                ville: formData.ville.trim(),
                adresse: formData.adresse.trim(),
                typeClient: formData.typeClient,
                numeroPiece: formData.numeroPiece || undefined,
                statut: formData.statut,
                dateCreation: new Date().toISOString().split('T')[0],
                commercial: formData.commercialId ? commerciaux.find(c => c.id === formData.commercialId) : undefined,
            };
            await createClient(clientData);
            navigate(ROUTES.CLIENTS);
        }
        catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création du client");
        }
        finally {
            setIsLoading(false);
        }
    };
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx("button", { onClick: () => navigate("/clients"), style: { padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }, children: _jsx(ArrowLeft, { size: 20 }) }), _jsxs("div", { children: [_jsx("h1", { style: { fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: "Nouveau client" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }, children: "Ajoutez un nouveau client \u00E0 la base" })] })] }), _jsxs("div", { style: { display: "flex", gap: 10 }, children: [_jsxs("button", { onClick: () => navigate("/clients"), style: { padding: "8px 20px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }, children: [_jsx(X, { size: 16 }), " Annuler"] }), _jsxs("button", { onClick: handleSubmit, disabled: isLoading, style: { padding: "8px 24px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: isLoading ? 0.7 : 1 }, children: [isLoading ? (_jsx("div", { style: { width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" } })) : (_jsx(Save, { size: 16 })), isLoading ? "Création..." : "Créer le client"] })] })] }), _jsxs("form", { onSubmit: handleSubmit, style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }, children: [submitError && (_jsxs("div", { style: { padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }, children: [_jsx(AlertCircle, { size: 18 }), " ", submitError] })), _jsxs(Section, { icon: User, title: "Informations personnelles", children: [_jsx(FormField, { label: "Nom", icon: User, name: "nom", value: formData.nom, onChange: handleChange, placeholder: "Nom du client", required: true, error: errors.nom }), _jsx(FormField, { label: "Pr\u00E9nom", icon: User, name: "prenom", value: formData.prenom, onChange: handleChange, placeholder: "Pr\u00E9nom du client", required: true, error: errors.prenom })] }), _jsxs(Section, { icon: Phone, title: "Contact", children: [_jsx(FormField, { label: "T\u00E9l\u00E9phone", icon: Phone, name: "telephone", value: formData.telephone, onChange: handleChange, placeholder: "+228 XX XX XX XX", required: true, error: errors.telephone }), _jsx(FormField, { label: "Email", icon: Mail, type: "email", name: "email", value: formData.email, onChange: handleChange, placeholder: "client@exemple.com", required: true, error: errors.email })] }), _jsxs(Section, { icon: MapPin, title: "Localisation", children: [_jsx(FormField, { label: "Ville", icon: MapPin, name: "ville", value: formData.ville, onChange: handleChange, placeholder: "Ville du client", required: true, error: errors.ville }), _jsx(FormField, { label: "Adresse", icon: MapPin, type: "textarea", name: "adresse", value: formData.adresse, onChange: handleChange, placeholder: "Adresse compl\u00E8te du client", rows: 2 })] }), _jsxs("div", { children: [_jsxs("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Building2, { size: 18 }), " Informations compl\u00E9mentaires"] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }, children: [_jsx(FormField, { label: "Type de client", icon: Building2, type: "select", name: "typeClient", value: formData.typeClient, onChange: handleChange, required: true, error: errors.typeClient, options: [
                                            { value: "particulier", label: "👤 Particulier" },
                                            { value: "entreprise", label: "🏢 Entreprise" },
                                        ] }), _jsx(FormField, { label: "Num\u00E9ro de pi\u00E8ce", icon: CreditCard, name: "numeroPiece", value: formData.numeroPiece, onChange: handleChange, placeholder: "CNI, Passeport, etc." }), _jsx(FormField, { label: "Statut", icon: UserCheck, type: "select", name: "statut", value: formData.statut, onChange: handleChange, options: [
                                            { value: "actif", label: "✅ Actif" },
                                            { value: "inactif", label: "❌ Inactif" },
                                        ] })] })] }), (user?.role === Role.MANAGER || user?.role === Role.DIRECTION) && (_jsxs("div", { children: [_jsxs("h3", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Users, { size: 18 }), " Commercial assign\u00E9"] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr", gap: 16 }, children: _jsx(FormField, { label: "Commercial", icon: Users, type: "select", name: "commercialId", value: formData.commercialId, onChange: handleChange, options: [
                                        { value: "", label: "Non assigné" },
                                        ...commerciaux.map(c => ({
                                            value: c.id,
                                            label: `${c.nom} ${c.prenom} (${c.secteur})`
                                        })),
                                    ] }) })] })), _jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }, children: [_jsxs("button", { type: "button", onClick: () => navigate("/clients"), style: { padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }, children: [_jsx(X, { size: 16, style: { marginRight: 6 } }), " Annuler"] }), _jsxs("button", { type: "submit", disabled: isLoading, style: { padding: "10px 32px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: isLoading ? 0.7 : 1 }, children: [isLoading ? (_jsx("div", { style: { width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" } })) : (_jsx(Save, { size: 16 })), isLoading ? "Création..." : "Créer le client"] })] })] }), _jsx("style", { children: `
        @keyframes spin { to { transform: rotate(360deg); } }
      ` })] }));
};
export default ClientCreatePage;
