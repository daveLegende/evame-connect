// src/presentation/pages/leasing/components/LeasingTable.tsx
import { LeasingContrat } from "@/domain/models/LeasingContrat";
import { StatusBadge, FrequencyBadge, formatPrice, formatDate, getDaysRemaining } from "@/core/helpers/helpers";
import { Eye, Edit, Receipt } from "lucide-react";

// Composant ProgressBar avec pourcentage affiché
const ProgressBar = ({ value, max }: { value: number; max: number }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const color = percentage >= 80 ? "var(--success)" : percentage >= 50 ? "var(--warning)" : "var(--brand)";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: "100%" }}>
      <div style={{ 
        width: "100%", 
        height: 6, 
        borderRadius: 3, 
        background: "var(--bg)", 
        overflow: "hidden",
        position: "relative",
      }}>
        <div style={{
          width: `${percentage}%`,
          height: "100%",
          background: color,
          borderRadius: 3,
          transition: "width 0.3s ease",
        }} />
      </div>
      <span style={{ 
        fontSize: 11, 
        fontWeight: 600, 
        color: color,
        fontVariantNumeric: "tabular-nums",
      }}>
        {Math.round(percentage)}%
      </span>
    </div>
  );
};

interface LeasingTableProps {
  contrats: LeasingContrat[];
  onView: (contrat: LeasingContrat) => void;
}

export const LeasingTable = ({ contrats, onView }: LeasingTableProps) => {
  if (contrats.length === 0) {
    return (
      <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>📄</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucun contrat leasing trouvé</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }}>Client / Moto</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Période</th>
            <th style={{ padding: "12px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Montant</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 100 }}>Progression</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Fréquence</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Statut</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contrats.map((contrat, index) => {
            const daysRemaining = getDaysRemaining(contrat);
            const isNearEnd = daysRemaining <= 7 && daysRemaining > 0;
            const isOverdue = daysRemaining < 0;

            return (
              <tr
                key={contrat.id}
                style={{
                  borderBottom: index < contrats.length - 1 ? "1px solid var(--border)" : "none",
                  background: isOverdue ? "var(--danger-light)" : isNearEnd ? "var(--warning-light)" : "transparent",
                }}
              >
                <td style={{ padding: "12px 16px" }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{contrat.clientNom}</div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>{contrat.motoModele}</div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>{contrat.clientTel}</div>
                  </div>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: 12, color: "var(--text-1)" }}>
                    <div>Début: {formatDate(contrat.dateDebut)}</div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>{contrat.dureeJours} jours</div>
                    {contrat.statut === 'actif' && (
                      <div style={{ fontSize: 10, fontWeight: 600, color: isOverdue ? "var(--danger)" : isNearEnd ? "var(--warning)" : "var(--success)" }}>
                        {isOverdue ? `⚠️ ${Math.abs(daysRemaining)}j dépassé` : isNearEnd ? `⏳ ${daysRemaining}j restants` : `✅ ${daysRemaining}j restants`}
                      </div>
                    )}
                  </div>
                </td>
                <td style={{ padding: "12px 16px", textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{formatPrice(contrat.montantTotal)}</div>
                  <div style={{ fontSize: 11, color: "var(--text-3)" }}>Payé: {formatPrice(contrat.montantPaye)}</div>
                  <div style={{ fontSize: 11, color: "var(--danger)", fontWeight: 500 }}>Reste: {formatPrice(contrat.resteAPayer)}</div>
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <ProgressBar value={contrat.montantPaye} max={contrat.montantTotal} />
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <FrequencyBadge frequency={contrat.frequence} />
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <StatusBadge status={contrat.statut} />
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                    <button onClick={() => onView(contrat)} style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }}>
                      <Eye size={16} />
                    </button>
                    <button style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }}>
                      <Edit size={16} />
                    </button>
                    <button style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }}>
                      <Receipt size={16} />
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