// src/presentation/pages/commerciaux/components/CommercialTable.tsx
import { Commercial } from "@/domain/models/Commercial";
import { StatusBadge } from "./CommercialBadges";
import { Eye, Edit, MoreVertical } from "lucide-react";

interface CommercialTableProps {
  commerciaux: Commercial[];
  onView: (commercial: Commercial) => void;
  formatCurrency: (amount: number) => string;
  getPerformanceColor: (commercial: Commercial) => string;
  getPerformanceLabel: (commercial: Commercial) => string;
}

export const CommercialTable = ({
  commerciaux,
  onView,
  formatCurrency,
  getPerformanceColor,
  getPerformanceLabel,
}: CommercialTableProps) => {
  if (commerciaux.length === 0) {
    return (
      <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--text-3)" }}>
        <Users size={48} style={{ margin: "0 auto 12px", opacity: 0.5 }} />
        <p style={{ fontSize: 14, fontWeight: 500, margin: 0 }}>Aucun commercial trouvé</p>
        <p style={{ fontSize: 12, margin: "4px 0 0" }}>Ajustez vos filtres ou ajoutez un nouveau commercial</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
        <colgroup>
          <col style={{ width: 100 }} />
          <col />
          <col style={{ width: 130 }} />
          <col style={{ width: 80 }} />
          <col style={{ width: 130 }} />
          <col style={{ width: 160 }} />
          <col style={{ width: 110 }} />
        </colgroup>
        <thead>
          <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
            <th style={thStyle}>Matricule</th>
            <th style={thStyle}>Nom</th>
            <th style={thStyle}>Secteur</th>
            <th style={{ ...thStyle, textAlign: "center" }}>Ventes</th>
            <th style={{ ...thStyle, textAlign: "right" }}>CA</th>
            <th style={{ ...thStyle, textAlign: "center" }}>Performance</th>
            <th style={{ ...thStyle, textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {commerciaux.map((commercial, index) => {
            const perfColor = getPerformanceColor(commercial);
            return (
              <tr
                key={commercial.id}
                style={{
                  borderBottom: index < commerciaux.length - 1 ? "1px solid var(--border)" : "none",
                  cursor: "pointer",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                onClick={() => onView(commercial)}
              >
                <td style={tdStyle}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-2)", fontVariantNumeric: "tabular-nums" }}>
                    {commercial.matricule}
                  </span>
                </td>
                <td style={tdStyle}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {commercial.prenom} {commercial.nom}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {commercial.email}
                  </div>
                </td>
                <td style={{ ...tdStyle, fontSize: 12, color: "var(--text-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {commercial.secteur}
                </td>
                <td style={{ ...tdStyle, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--text-1)" }}>
                  {commercial.performances?.ventes || 0}
                </td>
                <td style={{ ...tdStyle, textAlign: "right", fontSize: 12, fontWeight: 600, color: "var(--text-1)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                  {formatCurrency(commercial.performances?.total || 0)}
                </td>
                <td style={tdStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                    <div style={{ width: 50, height: 4, borderRadius: 2, background: "var(--border)", overflow: "hidden", flexShrink: 0 }}>
                      <div style={{
                        width: `${Math.min(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100, 100)}%`,
                        height: "100%",
                        background: perfColor,
                        borderRadius: 2,
                      }} />
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 500, color: perfColor, whiteSpace: "nowrap" }}>
                      {getPerformanceLabel(commercial)}
                    </span>
                  </div>
                </td>
                <td style={{ ...tdStyle, textAlign: "right" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 2 }}>
                    <button
                      onClick={(e) => { e.stopPropagation(); onView(commercial); }}
                      style={actionBtnStyle}
                      title="Voir les détails"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      style={actionBtnStyle}
                      title="Modifier"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      style={actionBtnStyle}
                      title="Plus d'options"
                    >
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// Styles
const thStyle: React.CSSProperties = {
  padding: "12px 16px",
  textAlign: "left",
  fontSize: 11,
  fontWeight: 600,
  color: "var(--text-3)",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};

const tdStyle: React.CSSProperties = {
  padding: "14px 16px",
  verticalAlign: "middle",
  overflow: "hidden",
};

const actionBtnStyle: React.CSSProperties = {
  padding: 6,
  border: "none",
  background: "none",
  cursor: "pointer",
  color: "var(--text-3)",
  borderRadius: "var(--radius-sm)",
  transition: "all 0.2s ease",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
};

// Import manquant
import { Users } from "lucide-react";