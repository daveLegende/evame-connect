// src/presentation/pages/techniciens/components/TechnicienGrid.tsx
import { Technicien } from "@/domain/models/Technicien";
import { StatusBadge, SpecialiteBadge } from "./TechnicienBadges";
import { getSatisfactionStars } from "@/core/helpers/TechnicienHelpers";

interface TechnicienGridProps {
  techniciens: Technicien[];
  onView: (technicien: Technicien) => void;
}

export const TechnicienGrid = ({ techniciens, onView }: TechnicienGridProps) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
      {techniciens.map((technicien) => (
        <div key={technicien.id} style={{ padding: 20, background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", transition: "all 0.2s ease", cursor: "pointer" }}
          onClick={() => onView(technicien)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)" }}>{technicien.prenom} {technicien.nom}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>{technicien.email}</div>
            </div>
            <StatusBadge actif={technicien.actif} />
          </div>

          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 12 }}>
            {technicien.specialite?.map((spec) => <SpecialiteBadge key={spec} specialite={spec} />)}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            <div style={{ padding: 8, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>{technicien.interventionsRealisees || 0}</div>
              <div style={{ fontSize: 10, color: "var(--text-3)" }}>Réalisées</div>
            </div>
            <div style={{ padding: 8, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>{technicien.interventionsEnCours || 0}</div>
              <div style={{ fontSize: 10, color: "var(--text-3)" }}>En cours</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 14 }}>{getSatisfactionStars(technicien.tauxSatisfaction || 0)}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-1)" }}>{technicien.tauxSatisfaction?.toFixed(1) || 0}</span>
            </div>
            <span style={{ fontSize: 10, color: "var(--text-3)" }}>{technicien.telephone}</span>
          </div>
        </div>
      ))}
    </div>
  );
};