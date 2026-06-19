// src/presentation/pages/techniciens/components/TechnicienTable.tsx
import { Technicien } from "@/domain/models/Technicien";
import { StatusBadge, SpecialiteBadge, NiveauBadge } from "./TechnicienBadges";
import { getSatisfactionStars } from "@/core/helpers/TechnicienHelpers";
import { Eye, Edit, MoreVertical } from "lucide-react";

interface TechnicienTableProps {
  techniciens: Technicien[];
  onView: (technicien: Technicien) => void;
}

export const TechnicienTable = ({ techniciens, onView }: TechnicienTableProps) => {
  if (techniciens.length === 0) {
    return (
      <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--text-3)" }}>
        <Wrench size={48} style={{ margin: "0 auto 12px", opacity: 0.5 }} />
        <p style={{ fontSize: 14, fontWeight: 500, margin: 0 }}>Aucun technicien trouvé</p>
        <p style={{ fontSize: 12, margin: "4px 0 0" }}>Ajustez vos filtres ou ajoutez un nouveau technicien</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
        <colgroup>
          <col style={{ width: 200 }} />
          <col style={{ width: 220 }} />
          <col style={{ width: 160 }} />
          <col style={{ width: 130 }} />
          <col style={{ width: 130 }} />
          <col style={{ width: 110 }} />
        </colgroup>
        <thead>
          <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
            <th style={thStyle}>Nom</th>
            <th style={thStyle}>Spécialités</th>
            <th style={thStyle}>Niveau</th>
            <th style={{ ...thStyle, textAlign: "center" }}>Interventions</th>
            <th style={thStyle}>Satisfaction</th>
            <th style={{ ...thStyle, textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {techniciens.map((technicien, index) => (
            <tr key={technicien.id} style={{ borderBottom: index < techniciens.length - 1 ? "1px solid var(--border)" : "none", cursor: "pointer", transition: "background 0.2s ease" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
              <td style={tdStyle}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {technicien.prenom} {technicien.nom}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {technicien.email}
                </div>
              </td>
              <td style={tdStyle}>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {technicien.specialite?.map((spec) => <SpecialiteBadge key={spec} specialite={spec} />)}
                </div>
              </td>
              <td style={tdStyle}>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {Object.entries(technicien.niveaux || {}).map(([spec, niveau]) => (
                    <span key={spec} style={{ fontSize: 10, fontWeight: 500, color: "#95A5A6", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {SpecialiteBadge({ specialite: spec }).props.children}: <NiveauBadge niveau={niveau} />
                    </span>
                  ))}
                </div>
              </td>
              <td style={{ ...tdStyle, textAlign: "center" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>{technicien.interventionsRealisees || 0}</div>
                <div style={{ fontSize: 10, color: "var(--text-3)", whiteSpace: "nowrap" }}>({technicien.interventionsEnCours || 0} en cours)</div>
              </td>
              <td style={tdStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}>
                  <span style={{ fontSize: 14 }}>{getSatisfactionStars(technicien.tauxSatisfaction || 0)}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-1)" }}>{technicien.tauxSatisfaction?.toFixed(1) || 0}</span>
                </div>
              </td>
              <td style={{ ...tdStyle, textAlign: "right" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 2 }}>
                  <button onClick={() => onView(technicien)} style={actionBtnStyle} title="Voir les détails"><Eye size={16} /></button>
                  <button style={actionBtnStyle} title="Modifier"><Edit size={16} /></button>
                  <button style={actionBtnStyle} title="Plus d'options"><MoreVertical size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Styles
const thStyle: React.CSSProperties = { padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.05em" };
const tdStyle: React.CSSProperties = { padding: "14px 16px", verticalAlign: "middle", overflow: "hidden" };
const actionBtnStyle: React.CSSProperties = { padding: 6, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)", borderRadius: "var(--radius-sm)", transition: "all 0.2s ease", display: "inline-flex", alignItems: "center", justifyContent: "center" };

// Import manquant
import { Wrench } from "lucide-react";