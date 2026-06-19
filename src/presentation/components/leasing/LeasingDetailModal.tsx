// src/presentation/pages/leasing/components/LeasingDetailModal.tsx
import { FrequencyBadge, formatPrice, ProgressBar, StatusBadge } from "@/core/helpers/helpers";
import { formatDate } from "@/core/utils/formatters";
import { LeasingContrat } from "@/domain/models/LeasingContrat";
import { Phone } from "lucide-react";

interface LeasingDetailModalProps {
  contrat: LeasingContrat | null;
  onClose: () => void;
}

export const LeasingDetailModal = ({ contrat, onClose }: LeasingDetailModalProps) => {
  if (!contrat) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--surface)",
          borderRadius: 16,
          padding: 32,
          maxWidth: 600,
          width: "100%",
          maxHeight: "80vh",
          overflow: "auto",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            fontSize: 20,
            color: "var(--text-3)",
            cursor: "pointer",
          }}
        >
          ✕
        </button>

        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Contrat Leasing</h2>
            <StatusBadge status={contrat.statut} />
          </div>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
            ID: {contrat.id} · {formatDate(contrat.dateDebut)}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Client</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{contrat.clientNom}</p>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}><Phone size={12} style={{ marginRight: 4 }} />{contrat.clientTel}</p>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>ID: {contrat.clientId}</div>
            </div>
          </div>

          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Moto</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{contrat.motoModele}</p>
              <FrequencyBadge frequency={contrat.frequence} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {[
              { label: "Total", value: formatPrice(contrat.montantTotal), color: "var(--text-1)" },
              { label: "Payé", value: formatPrice(contrat.montantPaye), color: "var(--success)" },
              { label: "Reste", value: formatPrice(contrat.resteAPayer), color: "var(--danger)" },
            ].map((item) => (
              <div key={item.label} style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>{item.label}</p>
                <p style={{ fontSize: 16, fontWeight: 700, color: item.color, margin: 0 }}>{item.value}</p>
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-2)", marginBottom: 4 }}>
              <span>Progression</span>
              <span>{Math.round(contrat.progression)}%</span>
            </div>
            <ProgressBar value={contrat.montantPaye} max={contrat.montantTotal} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Début</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatDate(contrat.dateDebut)}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Durée</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{contrat.dureeJours} jours</p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Montant journalier</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatPrice(contrat.montantJournalier)}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Dernier paiement</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{contrat.dernierPaiement ? formatDate(contrat.dernierPaiement) : "Aucun"}</p></div>
          </div>

          {contrat.observations && (
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Observations</p>
              <p style={{ fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", background: "var(--bg)", padding: 8, borderRadius: 6 }}>{contrat.observations}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};