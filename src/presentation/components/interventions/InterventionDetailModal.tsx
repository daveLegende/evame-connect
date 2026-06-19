// src/presentation/pages/interventions/components/InterventionDetailModal.tsx
import { Intervention } from "@/domain/models/Intervention";
import { StatusBadge, TypeBadge, PriorityBadge } from "./InterventionBadges";
import { formatDate, formatDateTime } from "@/core/helpers/InterventionHelpers";
import { Phone } from "lucide-react";

interface InterventionDetailModalProps {
  intervention: Intervention | null;
  onClose: () => void;
}

export const InterventionDetailModal = ({ intervention, onClose }: InterventionDetailModalProps) => {
  if (!intervention) return null;

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }} onClick={onClose}>
      <div style={{ background: "var(--surface)", borderRadius: 16, padding: 32, maxWidth: 600, width: "100%", maxHeight: "80vh", overflow: "auto", position: "relative" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 20, color: "var(--text-3)", cursor: "pointer" }}>✕</button>

        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Intervention #{intervention.id.slice(0, 8)}</h2>
              <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>{formatDateTime(intervention.date)}</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}><TypeBadge type={intervention.type} /> <StatusBadge status={intervention.statut} /></div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Client</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{intervention.clientNom}</p>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}><Phone size={12} style={{ marginRight: 4 }} />{intervention.clientTel}</p>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>ID: {intervention.clientId}</div>
            </div>
          </div>

          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Moto</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{intervention.motoModele}</p>
                {intervention.motoImmatriculation && <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>{intervention.motoImmatriculation}</p>}
              </div>
              <PriorityBadge priority={intervention.priorite} />
            </div>
          </div>

          <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Problème</p>
            <p style={{ fontSize: 14, color: "var(--text-1)", margin: "4px 0 0" }}>{intervention.probleme}</p>
          </div>

          {intervention.commentaire && (
            <div style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }}>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Commentaire</p>
              <p style={{ fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", fontStyle: "italic" }}>"{intervention.commentaire}"</p>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date de création</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatDate(intervention.date)}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date fin prévue</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{intervention.dateFinPrevue ? formatDate(intervention.dateFinPrevue) : "N/A"}</p></div>
            {intervention.dateFinReelle && <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date fin réelle</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatDate(intervention.dateFinReelle)}</p></div>}
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Technicien</p><p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{intervention.technicien?.nom} {intervention.technicien?.prenom || "Non assigné"}</p></div>
          </div>

          {intervention.piecesUtilisees && intervention.piecesUtilisees.length > 0 && (
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }}>Pièces utilisées</p>
              <div style={{ marginTop: 8 }}>
                {intervention.piecesUtilisees.map((piece, index) => (
                  <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", borderBottom: index < intervention.piecesUtilisees!.length - 1 ? "1px solid var(--border)" : "none", fontSize: 12 }}>
                    <span style={{ color: "var(--text-1)" }}>{piece.nom}{piece.reference && <span style={{ color: "var(--text-3)", marginLeft: 4 }}>({piece.reference})</span>}</span>
                    <span style={{ color: "var(--text-2)" }}>{piece.quantite} × {new Intl.NumberFormat("fr-FR").format(piece.prixUnitaire)} FCFA</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};