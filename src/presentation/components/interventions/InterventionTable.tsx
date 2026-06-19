// src/presentation/pages/interventions/components/InterventionTable.tsx
import { Intervention } from "@/domain/models/Intervention";
import { StatusBadge, TypeBadge, PriorityBadge } from "./InterventionBadges";
import { formatDate } from "@/core/helpers/InterventionHelpers";
import { User, Bike, Phone, Eye, Edit, Trash2 } from "lucide-react";

interface InterventionTableProps {
  interventions: Intervention[];
  onView: (intervention: Intervention) => void;
}

export const InterventionTable = ({ interventions, onView }: InterventionTableProps) => {
  if (interventions.length === 0) {
    return (
      <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🔧</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucune intervention trouvée</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }}>Client / Moto</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Problème</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Type</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Priorité</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Technicien</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Date</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Statut</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {interventions.map((intervention, index) => (
            <tr key={intervention.id} style={{ borderBottom: index < interventions.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s", background: intervention.priorite === 'haute' ? "var(--danger-light)" : "transparent" }}
              onMouseEnter={(e) => { if (intervention.priorite !== 'haute') e.currentTarget.style.background = "var(--bg)"; }}
              onMouseLeave={(e) => { if (intervention.priorite !== 'haute') e.currentTarget.style.background = "transparent"; }}>
              <td style={{ padding: "12px 16px" }}>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                    <User size={14} color="var(--text-3)" /> {intervention.clientNom}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                    <Bike size={12} color="var(--text-3)" /> {intervention.motoModele}
                    {intervention.motoImmatriculation && <span style={{ color: "var(--text-3)", marginLeft: 4 }}>({intervention.motoImmatriculation})</span>}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
                    <Phone size={11} color="var(--text-3)" /> {intervention.clientTel}
                  </div>
                </div>
              </td>
              <td style={{ padding: "12px 16px" }}>
                <div style={{ fontSize: 12, color: "var(--text-1)", maxWidth: 180 }}>
                  {intervention.probleme.length > 40 ? `${intervention.probleme.substring(0, 40)}...` : intervention.probleme}
                </div>
                {intervention.commentaire && <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>💬 {intervention.commentaire.length > 30 ? `${intervention.commentaire.substring(0, 30)}...` : intervention.commentaire}</div>}
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}><TypeBadge type={intervention.type} /></td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}><PriorityBadge priority={intervention.priorite} /></td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "var(--text-1)" }}>{intervention.technicien?.nom} {intervention.technicien?.prenom || "Non assigné"}</div>
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "var(--text-1)" }}>{formatDate(intervention.date)}</div>
                {intervention.dateFinPrevue && <div style={{ fontSize: 10, color: "var(--text-3)" }}>Fin prévue: {formatDate(intervention.dateFinPrevue)}</div>}
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}><StatusBadge status={intervention.statut} /></td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                  <button onClick={() => onView(intervention)} style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} title="Voir détails"><Eye size={16} /></button>
                  <button style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} title="Modifier"><Edit size={16} /></button>
                  <button style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--danger)", cursor: "pointer" }} title="Supprimer"><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};