// src/presentation/pages/techniciens/components/TechnicienDetailModal.tsx
import { Technicien } from "@/domain/models/Technicien";
import { StatusBadge, SpecialiteBadge, NiveauBadge } from "./TechnicienBadges";
import { X } from "lucide-react";

interface TechnicienDetailModalProps {
  technicien: Technicien | null;
  onClose: () => void;
}

export const TechnicienDetailModal = ({ technicien, onClose }: TechnicienDetailModalProps) => {
  if (!technicien) return null;

  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 51, background: "var(--surface)", borderRadius: "var(--radius-lg)", padding: 32, width: "90%", maxWidth: 600, maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)" }}>Technicien SAV</span>
              <StatusBadge actif={technicien.actif} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: "4px 0 0" }}>{technicien.prenom} {technicien.nom}</h2>
          </div>
          <button onClick={onClose} style={{ padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }}><X size={24} /></button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Email</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{technicien.email}</div>
          </div>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Téléphone</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{technicien.telephone}</div>
          </div>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Date d'embauche</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{new Date(technicien.dateEmbauche).toLocaleDateString('fr-FR')}</div>
          </div>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Disponibilité</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{technicien.disponibilite?.jours?.join(', ') || 'Non défini'}</div>
          </div>
        </div>

        <div style={{ padding: 16, background: "var(--surface-2)", borderRadius: "var(--radius-md)", marginBottom: 20 }}>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: "0 0 12px" }}>Compétences</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.entries(technicien.niveaux || {}).map(([spec, niveau]) => (
              <div key={spec} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: "var(--surface)", borderRadius: "var(--radius-sm)" }}>
                <span style={{ fontSize: 13, color: "var(--text-1)" }}><SpecialiteBadge specialite={spec} /></span>
                <NiveauBadge niveau={niveau} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: 16, background: "var(--surface-2)", borderRadius: "var(--radius-md)" }}>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: "0 0 12px" }}>Statistiques</h4>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)" }}>{technicien.interventionsRealisees || 0}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>Réalisées</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#F39C12" }}>{technicien.interventionsEnCours || 0}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>En cours</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#F1C40F" }}>{technicien.tauxSatisfaction?.toFixed(1) || 0}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>⭐ Satisfaction</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
          <button style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Modifier</button>
          <button onClick={onClose} style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Fermer</button>
        </div>
      </div>
    </>
  );
};