// src/presentation/pages/commerciaux/components/CommercialGrid.tsx
import { Commercial } from "@/domain/models/Commercial";
import { StatusBadge } from "./CommercialBadges";

interface CommercialGridProps {
  commerciaux: Commercial[];
  onView: (commercial: Commercial) => void;
  formatCurrency: (amount: number) => string;
  getPerformanceColor: (commercial: Commercial) => string;
  getPerformanceLabel: (commercial: Commercial) => string;
}

export const CommercialGrid = ({
  commerciaux,
  onView,
  formatCurrency,
  getPerformanceColor,
  getPerformanceLabel,
}: CommercialGridProps) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
      {commerciaux.map((commercial) => (
        <div
          key={commercial.id}
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            transition: "all 0.2s ease",
            cursor: "pointer",
          }}
          onClick={() => onView(commercial)}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)" }}>
                {commercial.prenom} {commercial.nom}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                {commercial.matricule}
              </div>
            </div>
            <StatusBadge actif={commercial.actif} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            <div style={{ padding: 8, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>
                {commercial.performances?.ventes || 0}
              </div>
              <div style={{ fontSize: 10, color: "var(--text-3)" }}>Ventes</div>
            </div>
            <div style={{ padding: 8, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>
                {formatCurrency(commercial.performances?.total || 0)}
              </div>
              <div style={{ fontSize: 10, color: "var(--text-3)" }}>CA</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: "var(--border)", overflow: "hidden" }}>
              <div style={{
                width: `${Math.min(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100, 100)}%`,
                height: "100%",
                background: getPerformanceColor(commercial),
                borderRadius: 2,
                transition: "width 0.3s ease",
              }} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 500, color: getPerformanceColor(commercial) }}>
              {getPerformanceLabel(commercial)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};