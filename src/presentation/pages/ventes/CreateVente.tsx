// src/presentation/pages/ventes/VenteCreatePage.tsx (version corrigée)
import { useState } from "react";
import { User, Bike, Phone, DollarSign, CreditCard, FileSignature, Percent, AlertCircle, Search } from "lucide-react";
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

  const handleSelectClient = (client: any) => {
    setField("clientId", client.id);
    setField("clientNom", `${client.nom} ${client.prenom}`);
    setField("clientTel", client.telephone);
    setClientSearch(`${client.nom} ${client.prenom} (${client.telephone})`);
    setShowClientDropdown(false);
  };

  const handleSelectMoto = (moto: any) => {
    setField("motoId", moto.id);
    setField("motoModele", moto.modele);
    setField("motoMarque", moto.marque || "");
    setMotoSearch(`${moto.modele} ${moto.marque || ""}`);
    setShowMotoDropdown(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      const commercial = getCommercialById(user?.id || '');
      if (!commercial) throw new Error('Commercial non trouvé');
      await new Promise(r => setTimeout(r, 1000));
      navigate("/ventes");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Erreur lors de la création");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px 28px", maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <VentePageHeader
        onBack={() => navigate("/ventes")}
        title="Nouvelle vente"
        subtitle="Créez une nouvelle vente pour un client"
      />

      <form onSubmit={handleSubmit} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
        <VenteError message={submitError || ""} />

        {/* Client */}
        <VenteSection icon={<User size={18} />} title="Informations client">
          <SearchDropdown
            label="Rechercher un client"
            icon={Search}
            placeholder="Nom, prénom, téléphone ou email..."
            searchValue={clientSearch}
            setSearchValue={setClientSearch}
            showDropdown={showClientDropdown}
            setShowDropdown={setShowClientDropdown}
            items={filteredClients}
            onSelect={handleSelectClient}
            required
            error={errors.clientId}
            renderItem={(client) => (
              <div>
                <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                  {client.nom} {client.prenom}
                </div>
                <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 12, marginTop: 2 }}>
                  <span>📱 {client.telephone}</span>
                  <span>✉️ {client.email}</span>
                  <span>📍 {client.ville}</span>
                </div>
                <div style={{ fontSize: 11, marginTop: 2 }}>
                  <span style={{ color: client.statut === 'actif' ? "var(--success)" : "var(--danger)" }}>
                    {client.statut === 'actif' ? '✅ Actif' : '❌ Inactif'}
                  </span>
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
                    setField("clientId", "");
                    setField("clientNom", "");
                    setField("clientTel", "");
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
        </VenteSection>

        {/* Moto */}
        <VenteSection icon={<Bike size={18} />} title="Informations moto">
          <SearchDropdown
            label="Rechercher une moto"
            icon={Search}
            placeholder="Modèle, marque..."
            searchValue={motoSearch}
            setSearchValue={setMotoSearch}
            showDropdown={showMotoDropdown}
            setShowDropdown={setShowMotoDropdown}
            items={filteredMotos}
            onSelect={handleSelectMoto}
            required
            error={errors.motoId}
            renderItem={(moto) => (
              <div>
                <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                  {moto.modele}
                </div>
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
                <div>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>Marque</span>
                  <div style={{ fontWeight: 500, color: "var(--text-1)" }}>
                    {formData.motoMarque}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setField("motoId", "");
                    setField("motoModele", "");
                    setField("motoMarque", "");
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
        </VenteSection>

        {/* Détails de la vente */}
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <DollarSign size={18} /> Détails de la vente
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <VenteFormField
              label="Montant (FCFA)" 
              icon={DollarSign} 
              type="number"
              name="montant"
              value={formData.montant} 
              onChange={handleChange} 
              placeholder="0" 
              required 
              error={errors.montant}
            />
            <VenteFormField
              label="Mode d'achat" 
              icon={FileSignature} 
              type="select"
              name="modeAchat"
              value={formData.modeAchat} 
              onChange={handleChange} 
              required 
              error={errors.modeAchat}
              options={[
                { value: "comptant", label: "💰 Comptant" },
                { value: "leasing", label: "📄 Leasing" }
              ]}
            />
            <VenteFormField
              label="Mode de paiement" 
              icon={CreditCard} 
              type="select"
              name="modePaiement"
              value={formData.modePaiement} 
              onChange={handleChange} 
              required 
              error={errors.modePaiement}
              options={[
                { value: "especes", label: "💵 Espèces" },
                { value: "virement", label: "🏦 Virement" },
                { value: "mobile_money", label: "📱 Mobile Money" },
                { value: "cheque", label: "📝 Chèque" },
              ]}
            />
            <VenteFormField
              label="Remise (%)" 
              icon={Percent} 
              type="number"
              name="remise"
              value={formData.remise} 
              onChange={handleChange} 
              placeholder="0"
              min="0"
              max="100"
            />
            <div style={{ gridColumn: "span 2" }}>
              <VenteFormField
                label="Observations" 
                icon={AlertCircle} 
                type="text"
                name="observations"
                value={formData.observations} 
                onChange={handleChange} 
                placeholder="Informations complémentaires..."
              />
            </div>
          </div>
        </div>

        <VenteSummary
          montant={formData.montant}
          remise={formData.remise}
          modeAchat={formData.modeAchat}
          modePaiement={formData.modePaiement}
        />

        <VenteFormActions
          onCancel={() => navigate("/ventes")}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </form>
    </div>
  );
}

export default VenteCreatePage;


