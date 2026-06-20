// src/presentation/pages/ventes/components/VenteTable.tsx
import { Vente } from "@/domain/models/Vente";
import { formatPrice, formatDate } from "@/core/helpers/VenteHelpers";
import { User, Bike, Phone, Calendar, Eye, Edit, Trash2 } from "lucide-react";
import { ModeAchatBadge, ModePaiementBadge, StatusBadge } from "./VenteBadges";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";

interface VenteTableProps {
  ventes: Vente[];
  onView: (vente: Vente) => void;
}

export const VenteTable = ({ ventes, onView }: VenteTableProps) => {
  const { user } = useAuthStore();
  const isCommercial = user?.role === Role.COMMERCIAL;

  if (ventes.length === 0) {
    return (
      <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🛒</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucune vente trouvée</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
            {isCommercial ? (
              <>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Client</th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Moto</th>
              </>
            ) : (
              <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }}>Client / Moto</th>
            )}
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Date</th>
            <th style={{ padding: "12px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Montant</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Mode achat</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Paiement</th>
            {!isCommercial && (
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Commercial</th>
            )}
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Statut</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ventes.map((vente, index) => (
            <tr key={vente.id} style={{ borderBottom: index < ventes.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
              {isCommercial ? (
                <>
                  <td style={{ padding: "12px 16px" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                        <User size={14} color="var(--text-3)" /> {vente.clientNom}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                        <Phone size={11} color="var(--text-3)" /> {vente.clientTel}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                        <Bike size={14} color="var(--text-3)" /> {vente.motoModele}
                      </div>
                      {vente.motoMarque && (
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                          {vente.motoMarque}
                        </div>
                      )}
                    </div>
                  </td>
                </>
              ) : (
                <td style={{ padding: "12px 16px" }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                      <User size={14} color="var(--text-3)" /> {vente.clientNom}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                      <Bike size={12} color="var(--text-3)" /> {vente.motoModele}
                      {vente.motoMarque && <span style={{ color: "var(--text-3)", marginLeft: 4 }}>({vente.motoMarque})</span>}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
                      <Phone size={11} color="var(--text-3)" /> {vente.clientTel}
                    </div>
                  </div>
                </td>
              )}
              <td style={{ padding: "12px 16px" }}>
                <div style={{ fontSize: 12, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 4 }}>
                  <Calendar size={13} color="var(--text-3)" />
                  <span>{formatDate(vente.date)}</span>
                </div>
              </td>
              <td style={{ padding: "12px 16px", textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{formatPrice(vente.montant)}</div>
                {vente.remise && vente.remise > 0 && <div style={{ fontSize: 11, color: "var(--success)" }}>-{vente.remise}% {vente.montantNet && formatPrice(vente.montantNet)}</div>}
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}><ModeAchatBadge mode={vente.modeAchat} /></td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}><ModePaiementBadge mode={vente.modePaiement} /></td>
              {!isCommercial && (
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: 12, color: "var(--text-1)" }}>{vente.commercial.nom}</div>
                </td>
              )}
              <td style={{ padding: "12px 16px", textAlign: "center" }}><StatusBadge status={vente.statut} /></td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                  <button onClick={() => onView(vente)} style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} title="Voir détails"><Eye size={16} /></button>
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