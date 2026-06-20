// // src/presentation/pages/leasing/LeasingCreatePage.tsx
// import { useState, useEffect, useMemo } from "react";
// import { 
//   ArrowLeft, 
//   Save, 
//   X, 
//   User, 
//   Bike, 
//   Phone, 
//   Calendar, 
//   DollarSign, 
//   CreditCard, 
//   FileSignature, 
//   AlertCircle,
//   Search,
//   Clock,
//   Percent,
//   RefreshCw
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useAuthStore } from "@/presentation/stores/authStore";
// import { useClientStore } from "@/presentation/stores/clientStore";
// import { useMotoStore } from "@/presentation/stores/motoStore";
// import { useLeasingStore } from "@/presentation/stores/leasingStore";
// import { LeasingContrat, FrequencePaiement, StatutLeasing } from "@/domain/models/LeasingContrat";
// import { Role } from "@/core/constants/roles";

// // ─── Composants ──────────────────────────────────────────────────────────────

// interface FormFieldProps {
//   label: string;
//   icon?: any;
//   type?: string;
//   name?: string;
//   value: any;
//   onChange: (e: any) => void;
//   placeholder?: string;
//   required?: boolean;
//   error?: string;
//   disabled?: boolean;
//   options?: Array<{ value: string; label: string }>;
//   min?: string | number;
//   max?: string | number;
// }

// const FormField = ({
//   label,
//   icon: Icon,
//   type = "text",
//   name,
//   value,
//   onChange,
//   placeholder,
//   required = false,
//   error,
//   disabled = false,
//   options,
//   min,
//   max,
// }: FormFieldProps) => {
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
//       <label style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 6 }}>
//         {Icon && <Icon size={14} />}
//         {label}
//         {required && <span style={{ color: "var(--danger)" }}>*</span>}
//       </label>
//       {type === "select" ? (
//         <select
//           name={name}
//           value={value}
//           onChange={onChange}
//           disabled={disabled}
//           style={{
//             padding: "10px 12px",
//             borderRadius: 8,
//             border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
//             background: disabled ? "var(--bg)" : "var(--surface)",
//             color: "var(--text-1)",
//             fontSize: 13,
//             outline: "none",
//             transition: "all 0.2s",
//             width: "100%",
//             cursor: disabled ? "not-allowed" : "pointer",
//           }}
//         >
//           <option value="">Sélectionner...</option>
//           {options?.map((opt) => (
//             <option key={opt.value} value={opt.value}>
//               {opt.label}
//             </option>
//           ))}
//         </select>
//       ) : (
//         <input
//           type={type}
//           name={name}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           disabled={disabled}
//           min={min}
//           max={max}
//           style={{
//             padding: "10px 12px",
//             borderRadius: 8,
//             border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
//             background: disabled ? "var(--bg)" : "var(--surface)",
//             color: "var(--text-1)",
//             fontSize: 13,
//             outline: "none",
//             transition: "all 0.2s",
//             width: "100%",
//             cursor: disabled ? "not-allowed" : "text",
//           }}
//         />
//       )}
//       {error && <span style={{ fontSize: 11, color: "var(--danger)" }}>{error}</span>}
//     </div>
//   );
// };

// const SearchDropdown = ({
//   items,
//   onSelect,
//   renderItem,
//   placeholder = "Rechercher...",
//   searchValue,
//   setSearchValue,
//   showDropdown,
//   setShowDropdown,
//   label,
//   icon: Icon,
//   required = false,
//   error,
// }: any) => {
//   return (
//     <div style={{ position: "relative" }}>
//       <FormField
//         label={label}
//         icon={Icon}
//         value={searchValue}
//         onChange={(e: any) => {
//           setSearchValue(e.target.value);
//           setShowDropdown(true);
//         }}
//         placeholder={placeholder}
//         required={required}
//         error={error}
//       />
//       {showDropdown && searchValue.length > 0 && (
//         <div
//           style={{
//             position: "absolute",
//             top: "100%",
//             left: 0,
//             right: 0,
//             background: "var(--surface)",
//             border: "1px solid var(--border)",
//             borderRadius: 8,
//             maxHeight: 250,
//             overflowY: "auto",
//             zIndex: 10,
//             marginTop: 4,
//             boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//           }}
//         >
//           {items.length > 0 ? (
//             items.slice(0, 10).map((item: any) => (
//               <div
//                 key={item.id}
//                 onClick={() => {
//                   onSelect(item);
//                   setShowDropdown(false);
//                 }}
//                 style={{
//                   padding: "10px 14px",
//                   cursor: "pointer",
//                   borderBottom: "1px solid var(--border)",
//                   transition: "background 0.15s",
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
//               >
//                 {renderItem(item)}
//               </div>
//             ))
//           ) : (
//             <div style={{ padding: "12px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
//               Aucun résultat trouvé
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// const Section = ({ icon, title, children }: { icon: any; title: string; children: React.ReactNode }) => {
//   const Icon = icon;
//   return (
//     <div>
//       <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
//         <Icon size={18} /> {title}
//       </h3>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>
//     </div>
//   );
// };

// // ─── Page principale ──────────────────────────────────────────────────────────

// export const LeasingCreatePage = () => {
//   const navigate = useNavigate();
//   const { user } = useAuthStore();
//   const { clients, fetchClients, fetchCommercialClients } = useClientStore();
//   const { motos, fetchMotos } = useMotoStore();
//   const { createContrat } = useLeasingStore();

//   const [isLoading, setIsLoading] = useState(false);
//   const [submitError, setSubmitError] = useState<string | null>(null);

//   // États de recherche
//   const [clientSearch, setClientSearch] = useState("");
//   const [motoSearch, setMotoSearch] = useState("");
//   const [showClientDropdown, setShowClientDropdown] = useState(false);
//   const [showMotoDropdown, setShowMotoDropdown] = useState(false);

//   // Formulaire
//   const [formData, setFormData] = useState({
//     clientId: "",
//     clientNom: "",
//     clientTel: "",
//     motoId: "",
//     motoModele: "",
//     dateDebut: new Date().toISOString().split('T')[0],
//     dureeJours: 180,
//     montantJournalier: 2000,
//     frequence: "mensuel" as FrequencePaiement,
//     observations: "",
//   });

//   const [errors, setErrors] = useState<Record<string, string>>({});

//   // Chargement des données
//   useEffect(() => {
//     if (user?.role === Role.COMMERCIAL) {
//       fetchCommercialClients(user.id);
//     } else {
//       fetchClients();
//     }
//     fetchMotos();
//   }, [user]);

//   // Calcul automatique
//   const montantTotal = formData.montantJournalier * formData.dureeJours;

//   // Filtrage des clients
//   const filteredClients = useMemo(() => {
//     const searchTerm = clientSearch.toLowerCase();
//     return clients.filter((client) => {
//       const fullName = `${client.nom} ${client.prenom} ${client.telephone} ${client.email}`.toLowerCase();
//       return fullName.includes(searchTerm) && client.statut !== 'inactif';
//     });
//   }, [clients, clientSearch]);

//   // Filtrage des motos disponibles
//   const filteredMotos = useMemo(() => {
//     const searchTerm = motoSearch.toLowerCase();
//     return motos.filter((moto) => {
//       const fullName = `${moto.modele} ${moto.marque || ""}`.toLowerCase();
//       return fullName.includes(searchTerm) && moto.disponible && moto.stock > 0;
//     });
//   }, [motos, motoSearch]);

//   const handleSelectClient = (client: any) => {
//     setFormData((prev) => ({
//       ...prev,
//       clientId: client.id,
//       clientNom: `${client.nom} ${client.prenom}`,
//       clientTel: client.telephone,
//     }));
//     setClientSearch(`${client.nom} ${client.prenom} (${client.telephone})`);
//     setShowClientDropdown(false);
//     if (errors.clientId) {
//       setErrors((prev) => {
//         const newErrors = { ...prev };
//         delete newErrors.clientId;
//         return newErrors;
//       });
//     }
//   };

//   const handleSelectMoto = (moto: any) => {
//     setFormData((prev) => ({
//       ...prev,
//       motoId: moto.id,
//       motoModele: moto.modele,
//     }));
//     setMotoSearch(`${moto.modele} ${moto.marque || ""}`);
//     setShowMotoDropdown(false);
//     if (errors.motoId) {
//       setErrors((prev) => {
//         const newErrors = { ...prev };
//         delete newErrors.motoId;
//         return newErrors;
//       });
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors((prev) => {
//         const newErrors = { ...prev };
//         delete newErrors[name];
//         return newErrors;
//       });
//     }
//     setSubmitError(null);
//   };

//   const validate = () => {
//     const newErrors: Record<string, string> = {};
//     if (!formData.clientId) newErrors.clientId = "Veuillez sélectionner un client";
//     if (!formData.motoId) newErrors.motoId = "Veuillez sélectionner une moto";
//     if (!formData.dateDebut) newErrors.dateDebut = "La date de début est requise";
//     if (formData.dureeJours <= 0) newErrors.dureeJours = "La durée doit être supérieure à 0";
//     if (formData.montantJournalier <= 0) newErrors.montantJournalier = "Le montant journalier doit être supérieur à 0";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;
//     setIsLoading(true);
//     setSubmitError(null);

//     try {
//       const dateFinPrevue = new Date(formData.dateDebut);
//       dateFinPrevue.setDate(dateFinPrevue.getDate() + formData.dureeJours);

//       const contratData: Partial<LeasingContrat> = {
//         clientId: formData.clientId,
//         clientNom: formData.clientNom,
//         clientTel: formData.clientTel,
//         motoId: formData.motoId,
//         motoModele: formData.motoModele,
//         dateDebut: formData.dateDebut,
//         dureeJours: formData.dureeJours,
//         dateFinPrevue: dateFinPrevue.toISOString().split('T')[0],
//         montantTotal: montantTotal,
//         montantJournalier: formData.montantJournalier,
//         frequence: formData.frequence,
//         montantPaye: 0,
//         resteAPayer: montantTotal,
//         progression: 0,
//         statut: 'actif' as StatutLeasing,
//         dernierPaiement: null,
//         observations: formData.observations || undefined,
//         // commercial: user,
//       };

//       await createContrat(contratData as LeasingContrat);
//       navigate("/leasing");
//     } catch (error) {
//       setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création du contrat");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
//       {/* Header */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//           <button
//             onClick={() => navigate("/leasing")}
//             style={{ padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
//           >
//             <ArrowLeft size={20} />
//           </button>
//           <div>
//             <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Nouveau contrat leasing</h1>
//             <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>Créez un nouveau contrat de leasing</p>
//           </div>
//         </div>
//         <div style={{ display: "flex", gap: 10 }}>
//           <button
//             onClick={() => navigate("/leasing")}
//             style={{ padding: "8px 20px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
//           >
//             <X size={16} /> Annuler
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={isLoading}
//             style={{ padding: "8px 24px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: isLoading ? 0.7 : 1 }}
//           >
//             {isLoading ? (
//               <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
//             ) : (
//               <Save size={16} />
//             )}
//             {isLoading ? "Création..." : "Créer le contrat"}
//           </button>
//         </div>
//       </div>

//       {/* Formulaire */}
//       <form onSubmit={handleSubmit} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
//         {submitError && (
//           <div style={{ padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
//             <AlertCircle size={18} /> {submitError}
//           </div>
//         )}

//         {/* Client */}
//         <Section icon={User} title="Informations client">
//           <SearchDropdown
//             label="Client"
//             icon={Search}
//             placeholder="Rechercher un client..."
//             searchValue={clientSearch}
//             setSearchValue={setClientSearch}
//             showDropdown={showClientDropdown}
//             setShowDropdown={setShowClientDropdown}
//             items={filteredClients}
//             onSelect={handleSelectClient}
//             required
//             error={errors.clientId}
//             renderItem={(client: any) => (
//               <div>
//                 <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{client.nom} {client.prenom}</div>
//                 <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }}>
//                   <span>📱 {client.telephone}</span>
//                   <span>📍 {client.ville}</span>
//                 </div>
//               </div>
//             )}
//           />
//           <FormField label="Téléphone" icon={Phone} value={formData.clientTel} onChange={() => {}} placeholder="Téléphone du client" disabled />
//           <FormField label="Nom complet" icon={User} value={formData.clientNom} onChange={() => {}} placeholder="Nom du client" disabled />
//         </Section>

//         {/* Moto */}
//         <Section icon={Bike} title="Informations moto">
//           <SearchDropdown
//             label="Moto"
//             icon={Search}
//             placeholder="Rechercher une moto..."
//             searchValue={motoSearch}
//             setSearchValue={setMotoSearch}
//             showDropdown={showMotoDropdown}
//             setShowDropdown={setShowMotoDropdown}
//             items={filteredMotos}
//             onSelect={handleSelectMoto}
//             required
//             error={errors.motoId}
//             renderItem={(moto: any) => (
//               <div>
//                 <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{moto.modele}</div>
//                 <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }}>
//                   <span>🏷️ {moto.marque}</span>
//                   <span>💰 {moto.prix?.toLocaleString()} FCFA</span>
//                   <span>📦 Stock: {moto.stock}</span>
//                 </div>
//               </div>
//             )}
//           />
//           <FormField label="Modèle" icon={Bike} value={formData.motoModele} onChange={() => {}} placeholder="Modèle de la moto" disabled />
//         </Section>

//         {/* Détails du leasing */}
//         <div>
//           <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
//             <FileSignature size={18} /> Détails du leasing
//           </h3>
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
//             <FormField
//               label="Date de début" icon={Calendar} type="date" name="dateDebut"
//               value={formData.dateDebut} onChange={handleChange} required error={errors.dateDebut}
//             />
//             <FormField
//               label="Durée (jours)" icon={Clock} type="number" name="dureeJours"
//               value={formData.dureeJours} onChange={handleChange} required error={errors.dureeJours}
//               min={1}
//             />
//             <FormField
//               label="Montant journalier (FCFA)" icon={DollarSign} type="number" name="montantJournalier"
//               value={formData.montantJournalier} onChange={handleChange} required error={errors.montantJournalier}
//               min={1}
//             />
//             <FormField
//               label="Fréquence de paiement" icon={CreditCard} type="select" name="frequence"
//               value={formData.frequence} onChange={handleChange} required
//               options={[
//                 { value: "journalier", label: "📅 Journalier" },
//                 { value: "hebdomadaire", label: "📅 Hebdomadaire" },
//                 { value: "mensuel", label: "📅 Mensuel" },
//               ]}
//             />
//             <div style={{ gridColumn: "span 2" }}>
//               <FormField
//                 label="Observations" icon={AlertCircle} type="text" name="observations"
//                 value={formData.observations} onChange={handleChange} placeholder="Informations complémentaires..."
//               />
//             </div>
//           </div>
//         </div>

//         {/* Récapitulatif */}
//         <div style={{ background: "var(--bg)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
//           <div>
//             <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Total contrat</p>
//             <p style={{ fontSize: 20, fontWeight: 700, color: "var(--brand)", margin: 0 }}>
//               {montantTotal.toLocaleString()} FCFA
//             </p>
//           </div>
//           <div>
//             <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Durée</p>
//             <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
//               {formData.dureeJours} jours
//             </p>
//           </div>
//           <div>
//             <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Montant journalier</p>
//             <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
//               {formData.montantJournalier.toLocaleString()} FCFA
//             </p>
//           </div>
//           <div>
//             <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Fréquence</p>
//             <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-1)", margin: 0, textTransform: "capitalize" }}>
//               {formData.frequence}
//             </p>
//           </div>
//           {formData.dateDebut && (
//             <div>
//               <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Date de fin prévue</p>
//               <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
//                 {new Date(new Date(formData.dateDebut).getTime() + formData.dureeJours * 86400000).toLocaleDateString('fr-FR')}
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Boutons d'action */}
//         <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
//           <button
//             type="button"
//             onClick={() => navigate("/leasing")}
//             style={{ padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }}
//           >
//             <X size={16} style={{ marginRight: 6 }} /> Annuler
//           </button>
//           <button
//             type="submit"
//             disabled={isLoading}
//             style={{ padding: "10px 32px", borderRadius: 8, border: "none", background: "var(--brand)", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: isLoading ? 0.7 : 1 }}
//           >
//             {isLoading ? (
//               <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
//             ) : (
//               <Save size={16} />
//             )}
//             {isLoading ? "Création..." : "Créer le contrat"}
//           </button>
//         </div>
//       </form>

//       <style>{`
//         @keyframes spin { to { transform: rotate(360deg); } }
//       `}</style>
//     </div>
//   );
// };

// export default LeasingCreatePage;


// src/presentation/pages/leasing/LeasingCreatePage.tsx
import { useState, useEffect, useMemo } from "react";
import { 
  ArrowLeft, 
  Save, 
  X, 
  User, 
  Bike, 
  Phone, 
  Calendar, 
  DollarSign, 
  CreditCard, 
  FileSignature, 
  AlertCircle,
  Search,
  Clock,
  RefreshCw
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/presentation/stores/authStore";
import { useClientStore } from "@/presentation/stores/clientStore";
import { useMotoStore } from "@/presentation/stores/motoStore";
import { useLeasingStore } from "@/presentation/stores/leasingStore";
import { LeasingContrat, FrequencePaiement, StatutLeasing } from "@/domain/models/LeasingContrat";
import { Role } from "@/core/constants/roles";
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

// ─── Page principale ──────────────────────────────────────────────────────────

export const LeasingCreatePage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { clients, fetchClients, fetchCommercialClients } = useClientStore();
  const { motos, fetchMotos } = useMotoStore();
  const { fetchCommercials, commercials } = useCommercialStore();
  const { createContrat } = useLeasingStore();

  const [isLoading, setIsLoading] = useState(false);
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
    dateDebut: new Date().toISOString().split('T')[0],
    dureeJours: 180,
    montantJournalier: 2000,
    frequence: "mensuel" as FrequencePaiement,
    observations: "",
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
    fetchCommercials(); // Charger les commerciaux
  }, [user]);

  // Calcul automatique
  const montantTotal = formData.montantJournalier * formData.dureeJours;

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

  // Récupération du commercial connecté
  const currentCommercial = useMemo(() => {
    if (!user) return null;
    return commercials.find(c => c.id === user.id);
  }, [user, commercials]);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
    if (!formData.dateDebut) newErrors.dateDebut = "La date de début est requise";
    if (formData.dureeJours <= 0) newErrors.dureeJours = "La durée doit être supérieure à 0";
    if (formData.montantJournalier <= 0) newErrors.montantJournalier = "Le montant journalier doit être supérieur à 0";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setSubmitError(null);

    try {
      const dateFinPrevue = new Date(formData.dateDebut);
      dateFinPrevue.setDate(dateFinPrevue.getDate() + formData.dureeJours);

      const contratData: Partial<LeasingContrat> = {
        clientId: formData.clientId,
        clientNom: formData.clientNom,
        clientTel: formData.clientTel,
        motoId: formData.motoId,
        motoModele: formData.motoModele,
        dateDebut: formData.dateDebut,
        dureeJours: formData.dureeJours,
        dateFinPrevue: dateFinPrevue.toISOString().split('T')[0],
        montantTotal: montantTotal,
        montantJournalier: formData.montantJournalier,
        frequence: formData.frequence,
        montantPaye: 0,
        resteAPayer: montantTotal,
        progression: 0,
        statut: 'actif' as StatutLeasing,
        dernierPaiement: null,
        observations: formData.observations || undefined,
        commercial: currentCommercial || undefined, // Ajout du commercial
      };

      await createContrat(contratData as LeasingContrat);
      navigate("/leasing");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création du contrat");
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
            onClick={() => navigate("/leasing")}
            style={{ padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Nouveau contrat leasing</h1>
            <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>Créez un nouveau contrat de leasing</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => navigate("/leasing")}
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
            {isLoading ? "Création..." : "Créer le contrat"}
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
          
          {/* Informations client sélectionné */}
          {formData.clientId && (
            <div style={{ 
              gridColumn: "span 2",
              background: "var(--bg)", 
              borderRadius: 8, 
              padding: "12px 16px",
              border: "1px solid var(--border)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Client sélectionné</span>
                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                    {formData.clientNom}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Téléphone</span>
                  <div style={{ fontWeight: 500, color: "var(--text-1)" }}>
                    {formData.clientTel}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      clientId: "",
                      clientNom: "",
                      clientTel: "",
                    }));
                    setClientSearch("");
                  }}
                  style={{
                    padding: "4px 12px",
                    borderRadius: 4,
                    border: "1px solid var(--danger)",
                    background: "transparent",
                    color: "var(--danger)",
                    fontSize: 11,
                    cursor: "pointer",
                  }}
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
          
          {/* Informations moto sélectionnée */}
          {formData.motoId && (
            <div style={{ 
              gridColumn: "span 2",
              background: "var(--bg)", 
              borderRadius: 8, 
              padding: "12px 16px",
              border: "1px solid var(--border)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Moto sélectionnée</span>
                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                    {formData.motoModele}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      motoId: "",
                      motoModele: "",
                    }));
                    setMotoSearch("");
                  }}
                  style={{
                    padding: "4px 12px",
                    borderRadius: 4,
                    border: "1px solid var(--danger)",
                    background: "transparent",
                    color: "var(--danger)",
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  Changer
                </button>
              </div>
            </div>
          )}
        </Section>

        {/* Détails du leasing */}
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <FileSignature size={18} /> Détails du leasing
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <FormField
              label="Date de début" icon={Calendar} type="date" name="dateDebut"
              value={formData.dateDebut} onChange={handleChange} required error={errors.dateDebut}
            />
            <FormField
              label="Durée (jours)" icon={Clock} type="number" name="dureeJours"
              value={formData.dureeJours} onChange={handleChange} required error={errors.dureeJours}
              min={1}
            />
            <FormField
              label="Montant journalier (FCFA)" icon={DollarSign} type="number" name="montantJournalier"
              value={formData.montantJournalier} onChange={handleChange} required error={errors.montantJournalier}
              min={1}
            />
            <FormField
              label="Fréquence de paiement" icon={CreditCard} type="select" name="frequence"
              value={formData.frequence} onChange={handleChange} required
              options={[
                { value: "journalier", label: "📅 Journalier" },
                { value: "hebdomadaire", label: "📅 Hebdomadaire" },
                { value: "mensuel", label: "📅 Mensuel" },
              ]}
            />
            <div style={{ gridColumn: "span 2" }}>
              <FormField
                label="Observations" icon={AlertCircle} type="text" name="observations"
                value={formData.observations} onChange={handleChange} placeholder="Informations complémentaires..."
              />
            </div>
          </div>
        </div>

        {/* Récapitulatif */}
        <div style={{ background: "var(--bg)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
          <div>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Total contrat</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: "var(--brand)", margin: 0 }}>
              {montantTotal.toLocaleString()} FCFA
            </p>
          </div>
          <div>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Durée</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
              {formData.dureeJours} jours
            </p>
          </div>
          <div>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Montant journalier</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
              {formData.montantJournalier.toLocaleString()} FCFA
            </p>
          </div>
          <div>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Fréquence</p>
            <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-1)", margin: 0, textTransform: "capitalize" }}>
              {formData.frequence}
            </p>
          </div>
          {formData.dateDebut && (
            <div>
              <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Date de fin prévue</p>
              <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
                {new Date(new Date(formData.dateDebut).getTime() + formData.dureeJours * 86400000).toLocaleDateString('fr-FR')}
              </p>
            </div>
          )}
        </div>

        {/* Boutons d'action */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
          <button
            type="button"
            onClick={() => navigate("/leasing")}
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
            {isLoading ? "Création..." : "Créer le contrat"}
          </button>
        </div>
      </form>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default LeasingCreatePage;