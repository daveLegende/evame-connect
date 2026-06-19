// src/presentation/pages/motos/components/MotoDetailModal.tsx
import { Moto } from "@/domain/models/Moto";
import { StatusBadge, CategoryBadge } from "./MotoBadges";
import { Bike, X } from "lucide-react";

interface MotoDetailModalProps {
  moto: Moto | null;
  onClose: () => void;
  formatPrice: (price: number) => string;
}

export const MotoDetailModal = ({ moto, onClose, formatPrice }: MotoDetailModalProps) => {
  if (!moto) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--surface)",
          borderRadius: 16,
          padding: 32,
          maxWidth: 500,
          width: "100%",
          maxHeight: "80vh",
          overflow: "auto",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            fontSize: 20,
            color: "var(--text-3)",
            cursor: "pointer",
          }}
        >
          <X size={24} />
        </button>

        <div style={{
          width: "100%",
          height: 200,
          borderRadius: 12,
          overflow: "hidden",
          background: "var(--bg)",
          marginBottom: 20,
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
                (e.target as HTMLImageElement).src = "https://via.placeholder.com/500x200/4F6CF7/FFFFFF?text=🏍️";
              }}
            />
          ) : (
            <Bike size={80} color="var(--text-3)" />
          )}
        </div>

        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{moto.modele}</h2>
          <p style={{ fontSize: 14, color: "var(--text-3)", margin: "4px 0 0" }}>{moto.marque}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Prix</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: "var(--brand)", margin: "2px 0 0" }}>
                {formatPrice(moto.prix)}
              </p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Prix Leasing / Jour</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                {moto.prixLeasingJour ? formatPrice(moto.prixLeasingJour) : "N/A"}
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Cylindrée</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                {moto.cylindree || "N/A"} cc
              </p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Année</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                {moto.annee || "N/A"}
              </p>
            </div>
          </div>

          <div>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Couleur</p>
            <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{moto.couleur}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Stock</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{moto.stock} unités</p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Catégorie</p>
              <CategoryBadge category={moto.categorie} />
            </div>
          </div>

          <div>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Statut</p>
            <StatusBadge disponible={moto.disponible} stock={moto.stock} />
          </div>

          {moto.dateAjout && (
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date d'ajout</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                {new Date(moto.dateAjout).toLocaleDateString('fr-FR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};