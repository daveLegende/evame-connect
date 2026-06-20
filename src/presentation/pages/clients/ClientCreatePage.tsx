// src/presentation/pages/clients/ClientCreatePage.tsx
import { useState } from "react";
import { 
  ArrowLeft, 
  Save, 
  X, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building2, 
  CreditCard, 
  AlertCircle,
  UserCheck,
  UserX,
  Search,
  Users
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useClientStore } from "@/presentation/stores/clientStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { MOCK_COMMERCIAUX } from "@/data/datasources/mock/commerciauxMock";
import { ROUTES } from "@/core/constants/routes";

// ─── Composants ──────────────────────────────────────────────────────────────

interface FormFieldProps {
  label: string;
  icon?: any;
  type?: string;
  name?: string;
  value: any;
  onChange: (e: any) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  options?: Array<{ value: string; label: string }>;
  rows?: number;
}

const FormField = ({
  label,
  icon: Icon,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  options,
  rows,
}: FormFieldProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 6 }}>
        {Icon && <Icon size={14} />}
        {label}
        {required && <span style={{ color: "var(--danger)" }}>*</span>}
      </label>
      {type === "select" ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          style={{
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
          }}
        >
          <option value="">Sélectionner...</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows || 3}
          style={{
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
          }}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          style={{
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
          }}
        />
      )}
      {error && <span style={{ fontSize: 11, color: "var(--danger)" }}>{error}</span>}
    </div>
  );
};

const Section = ({ icon, title, children }: { icon: any; title: string; children: React.ReactNode }) => {
  const Icon = icon;
  return (
    <div>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
        <Icon size={18} /> {title}
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>
    </div>
  );
};

// ─── Page principale ──────────────────────────────────────────────────────────

export const ClientCreatePage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { createClient } = useClientStore();

  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    ville: "",
    adresse: "",
    typeClient: "" as "particulier" | "entreprise" | "",
    numeroPiece: "",
    statut: "actif" as "actif" | "inactif",
    commercialId: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Filtrer les commerciaux (pour l'assignation)
  const commerciaux = MOCK_COMMERCIAUX.filter(c => c.actif);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
    const newErrors: Record<string, string> = {};
    if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
    if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
    if (!formData.telephone.trim()) newErrors.telephone = "Le téléphone est requis";
    if (!formData.email.trim()) newErrors.email = "L'email est requis";
    if (!formData.ville.trim()) newErrors.ville = "La ville est requise";
    if (!formData.typeClient) newErrors.typeClient = "Veuillez sélectionner le type de client";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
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
        typeClient: formData.typeClient as "particulier" | "entreprise",
        numeroPiece: formData.numeroPiece || undefined,
        statut: formData.statut,
        dateCreation: new Date().toISOString().split('T')[0],
        commercial: formData.commercialId ? commerciaux.find(c => c.id === formData.commercialId) : undefined,
      };

      await createClient(clientData as any);
      navigate(ROUTES.CLIENTS);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création du client");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => navigate("/clients")}
            style={{ padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Nouveau client</h1>
            <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>Ajoutez un nouveau client à la base</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => navigate("/clients")}
            style={{ padding: "8px 20px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
          >
            <X size={16} /> Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            style={{ padding: "8px 24px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: isLoading ? 0.7 : 1 }}
          >
            {isLoading ? (
              <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <Save size={16} />
            )}
            {isLoading ? "Création..." : "Créer le client"}
          </button>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Erreur générale */}
        {submitError && (
          <div style={{ padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <AlertCircle size={18} /> {submitError}
          </div>
        )}

        {/* Informations personnelles */}
        <Section icon={User} title="Informations personnelles">
          <FormField
            label="Nom" icon={User} name="nom"
            value={formData.nom} onChange={handleChange}
            placeholder="Nom du client" required
            error={errors.nom}
          />
          <FormField
            label="Prénom" icon={User} name="prenom"
            value={formData.prenom} onChange={handleChange}
            placeholder="Prénom du client" required
            error={errors.prenom}
          />
        </Section>

        {/* Contact */}
        <Section icon={Phone} title="Contact">
          <FormField
            label="Téléphone" icon={Phone} name="telephone"
            value={formData.telephone} onChange={handleChange}
            placeholder="+228 XX XX XX XX" required
            error={errors.telephone}
          />
          <FormField
            label="Email" icon={Mail} type="email" name="email"
            value={formData.email} onChange={handleChange}
            placeholder="client@exemple.com" required
            error={errors.email}
          />
        </Section>

        {/* Localisation */}
        <Section icon={MapPin} title="Localisation">
          <FormField
            label="Ville" icon={MapPin} name="ville"
            value={formData.ville} onChange={handleChange}
            placeholder="Ville du client" required
            error={errors.ville}
          />
          <FormField
            label="Adresse" icon={MapPin} type="textarea" name="adresse"
            value={formData.adresse} onChange={handleChange}
            placeholder="Adresse complète du client"
            rows={2}
          />
        </Section>

        {/* Informations complémentaires */}
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <Building2 size={18} /> Informations complémentaires
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <FormField
              label="Type de client" icon={Building2} type="select" name="typeClient"
              value={formData.typeClient} onChange={handleChange}
              required error={errors.typeClient}
              options={[
                { value: "particulier", label: "👤 Particulier" },
                { value: "entreprise", label: "🏢 Entreprise" },
              ]}
            />
            <FormField
              label="Numéro de pièce" icon={CreditCard} name="numeroPiece"
              value={formData.numeroPiece} onChange={handleChange}
              placeholder="CNI, Passeport, etc."
            />
            <FormField
              label="Statut" icon={UserCheck} type="select" name="statut"
              value={formData.statut} onChange={handleChange}
              options={[
                { value: "actif", label: "✅ Actif" },
                { value: "inactif", label: "❌ Inactif" },
              ]}
            />
          </div>
        </div>

        {/* Commercial (optionnel) */}
        {(user?.role === Role.MANAGER || user?.role === Role.DIRECTION) && (
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
              <Users size={18} /> Commercial assigné
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
              <FormField
                label="Commercial" icon={Users} type="select" name="commercialId"
                value={formData.commercialId} onChange={handleChange}
                options={[
                  { value: "", label: "Non assigné" },
                  ...commerciaux.map(c => ({ 
                    value: c.id, 
                    label: `${c.nom} ${c.prenom} (${c.secteur})` 
                  })),
                ]}
              />
            </div>
          </div>
        )}

        {/* Boutons d'action */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
          <button
            type="button"
            onClick={() => navigate("/clients")}
            style={{ padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }}
          >
            <X size={16} style={{ marginRight: 6 }} /> Annuler
          </button>
          <button
            type="submit"
            disabled={isLoading}
            style={{ padding: "10px 32px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: isLoading ? 0.7 : 1 }}
          >
            {isLoading ? (
              <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <Save size={16} />
            )}
            {isLoading ? "Création..." : "Créer le client"}
          </button>
        </div>
      </form>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default ClientCreatePage;