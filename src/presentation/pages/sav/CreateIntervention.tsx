// src/presentation/pages/sav/InterventionCreatePage.tsx
import { useState, useEffect, useMemo } from "react";
import { 
  ArrowLeft, 
  Save, 
  X, 
  User, 
  Bike, 
  Phone, 
  AlertCircle,
  Search,
  RefreshCw,
  Wrench,
  Settings,
  CheckSquare,
  Zap,
  Flag,
  Calendar,
  FileText,
  ToolCase,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/presentation/stores/authStore";
import { useClientStore } from "@/presentation/stores/clientStore";
import { useMotoStore } from "@/presentation/stores/motoStore";
import { useInterventionStore } from "@/presentation/stores/interventionStore";
import { TypeIntervention, StatutIntervention } from "@/domain/models/Intervention";
import { Role } from "@/core/constants/roles";
import { ROUTES } from "@/core/constants/routes";
import { useCommercialStore } from "@/presentation/stores/commerciauxStore";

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
  min?: string | number;
  max?: string | number;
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
  min,
  max,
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
          min={min}
          max={max}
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

const SearchDropdown = ({
  items,
  onSelect,
  renderItem,
  placeholder = "Rechercher...",
  searchValue,
  setSearchValue,
  showDropdown,
  setShowDropdown,
  label,
  icon: Icon,
  required = false,
  error,
}: any) => {
  return (
    <div style={{ position: "relative" }}>
      <FormField
        label={label}
        icon={Icon}
        value={searchValue}
        onChange={(e: any) => {
          setSearchValue(e.target.value);
          setShowDropdown(true);
        }}
        placeholder={placeholder}
        required={required}
        error={error}
      />
      {showDropdown && searchValue.length > 0 && (
        <div
          style={{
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
          }}
        >
          {items.length > 0 ? (
            items.slice(0, 10).map((item: any) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelect(item);
                  setShowDropdown(false);
                }}
                style={{
                  padding: "10px 14px",
                  cursor: "pointer",
                  borderBottom: "1px solid var(--border)",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {renderItem(item)}
              </div>
            ))
          ) : (
            <div style={{ padding: "12px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
              Aucun résultat trouvé
            </div>
          )}
        </div>
      )}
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

const TypeBadge = ({ type }: { type: TypeIntervention }) => {
  const config: Record<TypeIntervention, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    maintenance: { bg: "var(--brand-light)", color: "var(--brand)", label: "Maintenance", icon: <Settings size={12} /> },
    reparation: { bg: "#FEF3C7", color: "#D97706", label: "Réparation", icon: <Wrench size={12} /> },
    revision: { bg: "#D1FAE5", color: "#059669", label: "Révision", icon: <CheckSquare size={12} /> },
    urgence: { bg: "#FEE2E2", color: "#DC2626", label: "Urgence", icon: <Zap size={12} /> },
  };
  const style = config[type] || config.maintenance;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }}>
      {style.icon}{style.label}
    </span>
  );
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
  const [submitError, setSubmitError] = useState<string | null>(null);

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
    type: "" as TypeIntervention | "",
    statut: "nouvelle" as StatutIntervention,
    priorite: "" as 'basse' | 'moyenne' | 'haute' | "",
    probleme: "",
    commentaire: "",
    dateFinPrevue: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Chargement des données
  useEffect(() => {
    if (user?.role === Role.COMMERCIAL) {
      fetchCommercialClients(user.id);
    } else {
      fetchClients();
    }
    fetchMotos();
    fetchCommercials();
  }, [user]);

  // Récupération du commercial connecté
  const currentCommercial = useMemo(() => {
    if (!user) return null;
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

  const handleSelectClient = (client: any) => {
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

  const handleSelectMoto = (moto: any) => {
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
    if (!formData.clientId) newErrors.clientId = "Veuillez sélectionner un client";
    if (!formData.motoId) newErrors.motoId = "Veuillez sélectionner une moto";
    if (!formData.type) newErrors.type = "Veuillez sélectionner le type d'intervention";
    if (!formData.probleme || formData.probleme.trim().length < 3) {
      newErrors.probleme = "Veuillez décrire le problème (minimum 3 caractères)";
    }
    if (!formData.priorite) newErrors.priorite = "Veuillez sélectionner la priorité";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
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
        type: formData.type as TypeIntervention,
        statut: 'nouvelle' as StatutIntervention,
        priorite: formData.priorite as 'basse' | 'moyenne' | 'haute',
        probleme: formData.probleme.trim(),
        commentaire: formData.commentaire || undefined,
        date: new Date().toISOString().split('T')[0],
        dateFinPrevue: formData.dateFinPrevue || undefined,
        commercial: currentCommercial || undefined,
        technicien: undefined,
        piecesUtilisees: [],
      };

      await createIntervention(interventionData as any);
      navigate(ROUTES.SAV);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => navigate(ROUTES.SAV)}
            style={{ padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Nouvelle intervention</h1>
            <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>Créez une nouvelle intervention SAV</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => navigate(ROUTES.SAV)}
            style={{ padding: "8px 20px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
          >
            <X size={16} /> Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading || isSubmitting}
            style={{ padding: "8px 24px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: (isLoading || isSubmitting) ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: (isLoading || isSubmitting) ? 0.7 : 1 }}
          >
            {(isLoading || isSubmitting) ? (
              <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <Save size={16} />
            )}
            {(isLoading || isSubmitting) ? "Création..." : "Créer l'intervention"}
          </button>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
        {submitError && (
          <div style={{ padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <AlertCircle size={18} /> {submitError}
          </div>
        )}

        {/* Client */}
        <Section icon={User} title="Informations client">
          <SearchDropdown
            label="Client"
            icon={Search}
            placeholder="Rechercher un client..."
            searchValue={clientSearch}
            setSearchValue={setClientSearch}
            showDropdown={showClientDropdown}
            setShowDropdown={setShowClientDropdown}
            items={filteredClients}
            onSelect={handleSelectClient}
            required
            error={errors.clientId}
            renderItem={(client: any) => (
              <div>
                <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{client.nom} {client.prenom}</div>
                <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }}>
                  <span>📱 {client.telephone}</span>
                  <span>📍 {client.ville}</span>
                </div>
              </div>
            )}
          />
          
          {formData.clientId && (
            <div style={{ gridColumn: "span 2", background: "var(--bg)", borderRadius: 8, padding: "12px 16px", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Client sélectionné</span>
                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{formData.clientNom}</div>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Téléphone</span>
                  <div style={{ fontWeight: 500, color: "var(--text-1)" }}>{formData.clientTel}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, clientId: "", clientNom: "", clientTel: "" }));
                    setClientSearch("");
                  }}
                  style={{ padding: "4px 12px", borderRadius: 4, border: "1px solid var(--danger)", background: "transparent", color: "var(--danger)", fontSize: 11, cursor: "pointer" }}
                >
                  Changer
                </button>
              </div>
            </div>
          )}
        </Section>

        {/* Moto */}
        <Section icon={Bike} title="Informations moto">
          <SearchDropdown
            label="Moto"
            icon={Search}
            placeholder="Rechercher une moto..."
            searchValue={motoSearch}
            setSearchValue={setMotoSearch}
            showDropdown={showMotoDropdown}
            setShowDropdown={setShowMotoDropdown}
            items={filteredMotos}
            onSelect={handleSelectMoto}
            required
            error={errors.motoId}
            renderItem={(moto: any) => (
              <div>
                <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{moto.modele}</div>
                <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }}>
                  <span>🏷️ {moto.marque}</span>
                  <span>💰 {moto.prix?.toLocaleString()} FCFA</span>
                  <span>📦 Stock: {moto.stock}</span>
                </div>
              </div>
            )}
          />
          
          {formData.motoId && (
            <div style={{ gridColumn: "span 2", background: "var(--bg)", borderRadius: 8, padding: "12px 16px", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Moto sélectionnée</span>
                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{formData.motoModele}</div>
                </div>
                {formData.motoImmatriculation && (
                  <div>
                    <span style={{ fontSize: 11, color: "var(--text-3)" }}>Immatriculation</span>
                    <div style={{ fontWeight: 500, color: "var(--text-1)" }}>{formData.motoImmatriculation}</div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, motoId: "", motoModele: "", motoImmatriculation: "" }));
                    setMotoSearch("");
                  }}
                  style={{ padding: "4px 12px", borderRadius: 4, border: "1px solid var(--danger)", background: "transparent", color: "var(--danger)", fontSize: 11, cursor: "pointer" }}
                >
                  Changer
                </button>
              </div>
            </div>
          )}
        </Section>

        {/* Détails de l'intervention */}
        <Section icon={ToolCase} title="Détails de l'intervention">
          <FormField
            label="Type d'intervention" icon={Wrench} type="select" name="type"
            value={formData.type} onChange={handleChange} required error={errors.type}
            options={[
              { value: "maintenance", label: "🔧 Maintenance" },
              { value: "reparation", label: "🔨 Réparation" },
              { value: "revision", label: "✅ Révision" },
              { value: "urgence", label: "⚡ Urgence" },
            ]}
          />
          <FormField
            label="Priorité" icon={Flag} type="select" name="priorite"
            value={formData.priorite} onChange={handleChange} required error={errors.priorite}
            options={[
              { value: "basse", label: "🟢 Basse" },
              { value: "moyenne", label: "🟡 Moyenne" },
              { value: "haute", label: "🔴 Haute" },
            ]}
          />
          <div style={{ gridColumn: "span 2" }}>
            <FormField
              label="Description du problème" icon={AlertCircle} type="textarea" name="probleme"
              value={formData.probleme} onChange={handleChange} required error={errors.probleme}
              placeholder="Décrivez le problème rencontré..." rows={3}
            />
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <FormField
              label="Commentaire additionnel" icon={FileText} type="textarea" name="commentaire"
              value={formData.commentaire} onChange={handleChange}
              placeholder="Informations complémentaires..." rows={2}
            />
          </div>
          <FormField
            label="Date de fin prévue" icon={Calendar} type="date" name="dateFinPrevue"
            value={formData.dateFinPrevue} onChange={handleChange}
          />
        </Section>

        {/* Récapitulatif */}
        {(formData.type || formData.priorite || formData.probleme) && (
          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
            {formData.type && (
              <div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Type</p>
                <div style={{ marginTop: 4 }}><TypeBadge type={formData.type as TypeIntervention} /></div>
              </div>
            )}
            {formData.priorite && (
              <div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Priorité</p>
                <p style={{ fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: formData.priorite === "haute" ? "var(--danger)" : formData.priorite === "moyenne" ? "var(--warning)" : "var(--text-3)" }}>
                  {formData.priorite === "haute" && "🔴 Haute"}
                  {formData.priorite === "moyenne" && "🟡 Moyenne"}
                  {formData.priorite === "basse" && "🟢 Basse"}
                </p>
              </div>
            )}
            {formData.dateFinPrevue && (
              <div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Date fin prévue</p>
                <p style={{ fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: "var(--text-1)" }}>
                  {new Date(formData.dateFinPrevue).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                </p>
              </div>
            )}
            <div>
              <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Statut</p>
              <p style={{ fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: "var(--brand)" }}>🆕 Nouvelle</p>
            </div>
          </div>
        )}

        {/* Boutons d'action */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
          <button
            type="button"
            onClick={() => navigate(ROUTES.SAV)}
            style={{ padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isLoading || isSubmitting}
            style={{ padding: "10px 32px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: (isLoading || isSubmitting) ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: (isLoading || isSubmitting) ? 0.7 : 1 }}
          >
            {(isLoading || isSubmitting) ? (
              <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <Save size={16} />
            )}
            {(isLoading || isSubmitting) ? "Création..." : "Créer l'intervention"}
          </button>
        </div>
      </form>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default InterventionCreatePage;