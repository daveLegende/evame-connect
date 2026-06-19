// src/presentation/pages/ventes/components/VenteDetailModal.tsx
import { Vente } from "@/domain/models/Vente";
import { formatPrice, formatDateTime } from "@/core/helpers/VenteHelpers";
import { Phone } from "lucide-react";
import { ModeAchatBadge, ModePaiementBadge, StatusBadge } from "./VenteBadges";

interface VenteDetailModalProps {
  vente: Vente | null;
  onClose: () => void;
}

export const VenteDetailModal = ({ vente, onClose }: VenteDetailModalProps) => {
  if (!vente) return null;

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }} onClick={onClose}>
      <div style={{ background: "var(--surface)", borderRadius: 16, padding: 32, maxWidth: 550, width: "100%", maxHeight: "80vh", overflow: "auto", position: "relative" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 20, color: "var(--text-3)", cursor: "pointer" }}>✕</button>

        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Vente #{vente.id.slice(0, 8)}</h2>
              <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>{formatDateTime(vente.date)}</p>
            </div>
            <StatusBadge status={vente.statut} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Client</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{vente.clientNom}</p>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}><Phone size={12} style={{ marginRight: 4 }} />{vente.clientTel}</p>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>ID: {vente.clientId}</div>
            </div>
          </div>

          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Moto</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{vente.motoModele}</p>
                {vente.motoMarque && <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>{vente.motoMarque}</p>}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>ID: {vente.motoId}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
              <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Total</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{formatPrice(vente.montant)}</p>
            </div>
            {vente.remise && vente.remise > 0 ? (
              <>
                <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                  <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Remise</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "var(--success)", margin: 0 }}>{vente.remise}%</p>
                </div>
                <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                  <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Net</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "var(--brand)", margin: 0 }}>{formatPrice(vente.montantNet || vente.montant)}</p>
                </div>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Mode achat</p>
                <ModeAchatBadge mode={vente.modeAchat} />
              </div>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Mode achat</p><ModeAchatBadge mode={vente.modeAchat} /></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Mode paiement</p><ModePaiementBadge mode={vente.modePaiement} /></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Commercial</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{vente.commercial.nom}</p></div>
            {vente.leasingId && <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Contrat leasing</p><p style={{ fontSize: 13, color: "var(--brand)", margin: 0 }}>{vente.leasingId}</p></div>}
          </div>

          {vente.observations && (
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Observations</p>
              <p style={{ fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", background: "var(--bg)", padding: 8, borderRadius: 6, fontStyle: "italic" }}>"{vente.observations}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};