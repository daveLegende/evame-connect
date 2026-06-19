// src/presentation/pages/motos/components/MotoTable.tsx
import { Moto } from "@/domain/models/Moto";
import { StatusBadge, CategoryBadge } from "./MotoBadges";
import { Eye, Edit, Trash2, Bike, Gauge, Tag } from "lucide-react";

interface MotoTableProps {
  motos: Moto[];
  onView: (moto: Moto) => void;
  formatPrice: (price: number) => string;
}

export const MotoTable = ({ motos, onView, formatPrice }: MotoTableProps) => {
  if (motos.length === 0) {
    return (
      <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🏍️</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucune moto trouvée</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", width: 60 }}>Image</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>Modèle</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>Détails</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>Prix</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>Stock</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>Statut</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {motos.map((moto, index) => (
            <tr
              key={moto.id}
              style={{
                borderBottom: index < motos.length - 1 ? "1px solid var(--border)" : "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <td style={{ padding: "12px 16px" }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  overflow: "hidden",
                  background: "var(--bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  {moto.image ? (
                    <img
                      src={moto.image}
                      alt={moto.modele}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://via.placeholder.com/48x48/4F6CF7/FFFFFF?text=🏍️";
                      }}
                    />
                  ) : (
                    <Bike size={24} color="var(--text-3)" />
                  )}
                </div>
              </td>

              <td style={{ padding: "12px 16px" }}>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{moto.modele}</div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{moto.marque}</div>
                </div>
              </td>

              <td style={{ padding: "12px 16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                    <Gauge size={13} color="var(--text-3)" />
                    {moto.cylindree || "N/A"} cc
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                    <Tag size={13} color="var(--text-3)" />
                    {moto.couleur}
                  </div>
                </div>
              </td>

              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{formatPrice(moto.prix)}</div>
                {moto.prixLeasingJour && (
                  <div style={{ fontSize: 10, color: "var(--text-3)" }}>{formatPrice(moto.prixLeasingJour)}/jour</div>
                )}
              </td>

              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <span style={{ fontWeight: 600, color: moto.stock <= 3 && moto.stock > 0 ? "var(--warning)" : "var(--text-1)" }}>
                  {moto.stock}
                </span>
              </td>

              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <StatusBadge disponible={moto.disponible} stock={moto.stock} />
              </td>

              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                  <button
                    onClick={() => onView(moto)}
                    style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }}
                    title="Voir"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }}
                    title="Modifier"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--danger)", cursor: "pointer" }}
                    title="Supprimer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};