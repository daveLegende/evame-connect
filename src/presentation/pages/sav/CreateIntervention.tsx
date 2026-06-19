// src/presentation/pages/sav/InterventionCreatePage.tsx
import { useState, useEffect } from "react";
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
  Clock,
  FileText,
  ToolCase,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useInterventionStore } from "@/presentation/stores/interventionStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { TypeIntervention, StatutIntervention } from "@/domain/models/Intervention";
import { MOCK_CLIENTS } from "@/data/datasources/mock/clientsMock";
import { getCommercialById } from "@/data/datasources/mock/commerciauxMock";
import { MOCK_MOTOS } from "@/data/datasources/mock/motosMock";
import { ROUTES } from "@/core/constants/routes";

// ─── Composants ──────────────────────────────────────────────────────────────

const InputField = ({
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  options,
  rows,
}: {
  label: string;
  icon?: any;
  type?: string;
  value: any;
  onChange: (e: any) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  options?: Array<{ value: string; label: string }>;
  rows?: number;
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--text-2)",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        {Icon && <Icon size={14} />}
        {label}
        {required && <span style={{ color: "var(--danger)" }}>*</span>}
      </label>
      {type === "select" ? (
        <select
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
          }}
        />
      )}
      {error && (
        <span style={{ fontSize: 11, color: "var(--danger)" }}>{error}</span>
      )}
    </div>
  );
};

const TypeBadge = ({ type }: { type: TypeIntervention }) => {
  const config: Record<TypeIntervention, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    maintenance: {
      bg: "var(--brand-light)",
      color: "var(--brand)",
      label: "Maintenance",
      icon: <Settings size={12} />,
    },
    reparation: {
      bg: "#FEF3C7",
      color: "#D97706",
      label: "Réparation",
      icon: <Wrench size={12} />,
    },
    revision: {
      bg: "#D1FAE5",
      color: "#059669",
      label: "Révision",
      icon: <CheckSquare size={12} />,
    },
    urgence: {
      bg: "#FEE2E2",
      color: "#DC2626",
      label: "Urgence",
      icon: <Zap size={12} />,
    },
  };

  const style = config[type] || config.maintenance;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 10px",
        borderRadius: 12,
        fontSize: 10,
        fontWeight: 600,
        background: style.bg,
        color: style.color,
      }}
    >
      {style.icon}
      {style.label}
    </span>
  );
};

// ─── Page principale ──────────────────────────────────────────────────────────

export function InterventionCreatePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { isLoading } = useInterventionStore();

  // États du formulaire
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

  // États de recherche
  const [clientSearch, setClientSearch] = useState("");
  const [motoSearch, setMotoSearch] = useState("");
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [showMotoDropdown, setShowMotoDropdown] = useState(false);

  // États d'erreur
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Filtrage des clients
  const filteredClients = MOCK_CLIENTS.filter((client) =>
    `${client.nom} ${client.prenom} ${client.telephone}`
      .toLowerCase()
      .includes(clientSearch.toLowerCase())
  );

  // Filtrage des motos
  const filteredMotos = MOCK_MOTOS.filter((moto) =>
    `${moto.modele} ${moto.marque || ""}`
      .toLowerCase()
      .includes(motoSearch.toLowerCase())
  );

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Effacer l'erreur du champ
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    setSubmitError(null);
  };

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};

    if (!formData.clientId) newErrors.clientId = "Veuillez sélectionner un client";
    if (!formData.motoId) newErrors.motoId = "Veuillez sélectionner une moto";
    if (!formData.type) newErrors.type = "Veuillez sélectionner le type d'intervention";
    if (!formData.probleme || formData.probleme.trim().length < 3) {
      newErrors.probleme = "Veuillez décrire le problème (minimum 3 caractères)";
    }
    if (!formData.priorite) newErrors.priorite = "Veuillez sélectionner la priorité";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // Récupérer le commercial
      const commercial = getCommercialById(user?.id || '');
      if (!commercial) {
        throw new Error('Commercial non trouvé');
      }

      // Construire l'intervention
      const interventionData = {
        id: `int-${Date.now()}`,
        clientId: formData.clientId,
        clientNom: formData.clientNom,
        clientTel: formData.clientTel,
        motoId: formData.motoId,
        motoModele: formData.motoModele,
        motoImmatriculation: formData.motoImmatriculation,
        type: formData.type as TypeIntervention,
        statut: 'nouvelle' as StatutIntervention,
        priorite: formData.priorite as 'basse' | 'moyenne' | 'haute',
        probleme: formData.probleme,
        commentaire: formData.commentaire || undefined,
        date: new Date().toISOString().split('T')[0],
        dateFinPrevue: formData.dateFinPrevue || undefined,
        commercial: commercial,
        technicien: undefined,
        piecesUtilisees: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Appeler le store pour créer
    //   await createIntervention(interventionData);
      navigate("/interventions");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création");
    }
  };

  // ─── Rendu ──────────────────────────────────────────────────────────────────

  return (
    <div
      style={{
        padding: "24px 28px",
        maxWidth: 900,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* ─── En-tête ─── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => navigate(ROUTES.SAV)}
            style={{
              padding: 8,
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-2)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
              Nouvelle intervention
            </h1>
            <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
              Créez une nouvelle intervention SAV
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => navigate("/interventions")}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-2)",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.2s",
            }}
          >
            <X size={16} />
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            style={{
              padding: "8px 24px",
              borderRadius: 8,
              border: "none",
              background: "var(--brand)",
              color: "white",
              cursor: isLoading ? "not-allowed" : "pointer",
              fontSize: 13,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {isLoading ? "Création..." : "Créer l'intervention"}
          </button>
        </div>
      </div>

      {/* ─── Formulaire ─── */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "28px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Erreur générale */}
        {submitError && (
          <div
            style={{
              padding: "12px 16px",
              borderRadius: 8,
              background: "var(--danger-light)",
              color: "var(--danger)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
            }}
          >
            <AlertCircle size={18} />
            {submitError}
          </div>
        )}

        {/* ─── Section Client ─── */}
        <div>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--text-2)",
              margin: "0 0 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <User size={18} />
            Informations client
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {/* Recherche client */}
            <div style={{ position: "relative" }}>
              <InputField
                label="Client"
                icon={Search}
                value={clientSearch}
                onChange={(e) => {
                  setClientSearch(e.target.value);
                  setShowClientDropdown(true);
                }}
                placeholder="Rechercher un client..."
                required
                error={errors.clientId}
              />
              {showClientDropdown && clientSearch.length > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    maxHeight: 200,
                    overflowY: "auto",
                    zIndex: 10,
                    marginTop: 4,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  {filteredClients.length > 0 ? (
                    filteredClients.slice(0, 10).map((client) => (
                      <div
                        key={client.id}
                        onClick={() => handleSelectClient(client)}
                        style={{
                          padding: "10px 14px",
                          cursor: "pointer",
                          borderBottom: "1px solid var(--border)",
                          transition: "background 0.15s",
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "var(--bg)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <span style={{ fontWeight: 500, color: "var(--text-1)" }}>
                          {client.nom} {client.prenom}
                        </span>
                        <span style={{ fontSize: 12, color: "var(--text-3)" }}>
                          {client.telephone} • {client.ville}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div
                      style={{
                        padding: "12px",
                        textAlign: "center",
                        color: "var(--text-3)",
                        fontSize: 13,
                      }}
                    >
                      Aucun client trouvé
                    </div>
                  )}
                </div>
              )}
            </div>

            <InputField
              label="Téléphone"
              icon={Phone}
              value={formData.clientTel}
              onChange={() => {}}
              placeholder="Téléphone du client"
              disabled
            />

            <InputField
              label="Nom complet"
              icon={User}
              value={formData.clientNom}
              onChange={() => {}}
              placeholder="Nom du client"
              disabled
            />
          </div>
        </div>

        {/* ─── Section Moto ─── */}
        <div>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--text-2)",
              margin: "0 0 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Bike size={18} />
            Informations moto
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {/* Recherche moto */}
            <div style={{ position: "relative" }}>
              <InputField
                label="Moto"
                icon={Search}
                value={motoSearch}
                onChange={(e) => {
                  setMotoSearch(e.target.value);
                  setShowMotoDropdown(true);
                }}
                placeholder="Rechercher une moto..."
                required
                error={errors.motoId}
              />
              {showMotoDropdown && motoSearch.length > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    maxHeight: 200,
                    overflowY: "auto",
                    zIndex: 10,
                    marginTop: 4,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  {filteredMotos.length > 0 ? (
                    filteredMotos.slice(0, 10).map((moto) => (
                      <div
                        key={moto.id}
                        onClick={() => handleSelectMoto(moto)}
                        style={{
                          padding: "10px 14px",
                          cursor: "pointer",
                          borderBottom: "1px solid var(--border)",
                          transition: "background 0.15s",
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "var(--bg)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <span style={{ fontWeight: 500, color: "var(--text-1)" }}>
                          {moto.modele}
                        </span>
                        <span style={{ fontSize: 12, color: "var(--text-3)" }}>
                          {moto.marque}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div
                      style={{
                        padding: "12px",
                        textAlign: "center",
                        color: "var(--text-3)",
                        fontSize: 13,
                      }}
                    >
                      Aucune moto trouvée
                    </div>
                  )}
                </div>
              )}
            </div>

            <InputField
              label="Modèle"
              icon={Bike}
              value={formData.motoModele}
              onChange={() => {}}
              placeholder="Modèle de la moto"
              disabled
            />

            <InputField
              label="Immatriculation"
              value={formData.motoImmatriculation}
              onChange={() => {}}
              placeholder="Immatriculation"
              disabled
            />
          </div>
        </div>

        {/* ─── Section Intervention ─── */}
        <div>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--text-2)",
              margin: "0 0 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <ToolCase size={18} />
            Détails de l'intervention
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <InputField
              label="Type d'intervention"
              icon={Wrench}
              type="select"
            //   name="type"
              value={formData.type}
              onChange={handleChange}
              required
              error={errors.type}
              options={[
                { value: "maintenance", label: "🔧 Maintenance" },
                { value: "reparation", label: "🔨 Réparation" },
                { value: "revision", label: "✅ Révision" },
                { value: "urgence", label: "⚡ Urgence" },
              ]}
            />

            <InputField
              label="Priorité"
              icon={Flag}
              type="select"
            //   name="priorite"
              value={formData.priorite}
              onChange={handleChange}
              required
              error={errors.priorite}
              options={[
                { value: "basse", label: "🟢 Basse" },
                { value: "moyenne", label: "🟡 Moyenne" },
                { value: "haute", label: "🔴 Haute" },
              ]}
            />

            <div style={{ gridColumn: "span 2" }}>
              <InputField
                label="Description du problème"
                icon={AlertCircle}
                type="textarea"
                // name="probleme"
                value={formData.probleme}
                onChange={handleChange}
                placeholder="Décrivez le problème rencontré..."
                required
                error={errors.probleme}
                rows={3}
              />
            </div>

            <div style={{ gridColumn: "span 2" }}>
              <InputField
                label="Commentaire additionnel"
                icon={FileText}
                type="textarea"
                // name="commentaire"
                value={formData.commentaire}
                onChange={handleChange}
                placeholder="Informations complémentaires..."
                rows={2}
              />
            </div>

            <InputField
              label="Date de fin prévue"
              icon={Calendar}
              type="date"
            //   name="dateFinPrevue"
              value={formData.dateFinPrevue}
              onChange={handleChange}
              placeholder="Date de fin prévue"
            />
          </div>
        </div>

        {/* ─── Récapitulatif ─── */}
        {(formData.type || formData.priorite || formData.probleme) && (
          <div
            style={{
              background: "var(--bg)",
              borderRadius: 10,
              padding: "16px 20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 16,
            }}
          >
            {formData.type && (
              <div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                  Type
                </p>
                <div style={{ marginTop: 4 }}>
                  <TypeBadge type={formData.type as TypeIntervention} />
                </div>
              </div>
            )}
            {formData.priorite && (
              <div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                  Priorité
                </p>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    margin: "4px 0 0",
                    color:
                      formData.priorite === "haute"
                        ? "var(--danger)"
                        : formData.priorite === "moyenne"
                        ? "var(--warning)"
                        : "var(--text-3)",
                  }}
                >
                  {formData.priorite === "haute" && "🔴 Haute"}
                  {formData.priorite === "moyenne" && "🟡 Moyenne"}
                  {formData.priorite === "basse" && "🟢 Basse"}
                </p>
              </div>
            )}
            {formData.dateFinPrevue && (
              <div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                  Date fin prévue
                </p>
                <p style={{ fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: "var(--text-1)" }}>
                  {new Date(formData.dateFinPrevue).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
            )}
            <div>
              <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                Statut
              </p>
              <p style={{ fontSize: 14, fontWeight: 600, margin: "4px 0 0", color: "var(--brand)" }}>
                🆕 Nouvelle
              </p>
            </div>
          </div>
        )}

        {/* ─── Boutons d'action ─── */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
            paddingTop: 16,
            borderTop: "1px solid var(--border)",
          }}
        >
          <button
            type="button"
            onClick={() => navigate("/interventions")}
            style={{
              padding: "10px 24px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-2)",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              transition: "all 0.2s",
            }}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isLoading}
            style={{
              padding: "10px 32px",
              borderRadius: 8,
              border: "none",
              background: "var(--brand)",
              color: "white",
              cursor: isLoading ? "not-allowed" : "pointer",
              fontSize: 13,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {isLoading ? "Création..." : "Créer l'intervention"}
          </button>
        </div>
      </form>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}