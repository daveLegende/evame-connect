// src/presentation/pages/motos/components/MotoGrid.tsx
import { Moto } from "@/domain/models/Moto";
import { StatusBadge, CategoryBadge } from "./MotoBadges";
import { Bike, Gauge, Tag, Package } from "lucide-react";

interface MotoGridProps {
  motos: Moto[];
  onView: (moto: Moto) => void;
  formatPrice: (price: number) => string;
}

export const MotoGrid = ({ motos, onView, formatPrice }: MotoGridProps) => {
  if (motos.length === 0) {
    return (
      <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "48px 16px", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🏍️</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucune moto trouvée</p>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 16 }}>
      {motos.map((moto) => (
        <div
          key={moto.id}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            overflow: "hidden",
            transition: "all 0.2s",
            cursor: "pointer",
          }}
          onClick={() => onView(moto)}
          onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
        >
          <div style={{
            height: 180,
            background: "var(--bg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}>
            {moto.image ? (
              <img
                src={moto.image}
                alt={moto.modele}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/300x180/4F6CF7/FFFFFF?text=🏍️";
                }}
              />
            ) : (
              <Bike size={64} color="var(--text-3)" />
            )}
            <div style={{ position: "absolute", top: 8, right: 8 }}>
              <StatusBadge disponible={moto.disponible} stock={moto.stock} />
            </div>
            <div style={{ position: "absolute", top: 8, left: 8 }}>
              <CategoryBadge category={moto.categorie} />
            </div>
          </div>

          <div style={{ padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{moto.modele}</h3>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: "2px 0 0" }}>{moto.marque}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: "var(--brand)" }}>{formatPrice(moto.prix)}</div>
                {moto.prixLeasingJour && (
                  <div style={{ fontSize: 10, color: "var(--text-3)" }}>{formatPrice(moto.prixLeasingJour)}/jour</div>
                )}
              </div>
            </div>

            <div style={{
              display: "flex",
              gap: 12,
              paddingTop: 12,
              borderTop: "1px solid var(--border)",
              fontSize: 12,
              color: "var(--text-2)",
            }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Gauge size={14} /> {moto.cylindree || "N/A"} cc
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Tag size={14} /> {moto.couleur}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: "auto" }}>
                <Package size={14} /> {moto.stock}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};