// src/presentation/pages/ventes/components/VentePaymentDistribution.tsx
import { CreditCard } from "lucide-react";
import { formatPrice } from "@/core/helpers/VenteHelpers";
import { ModePaiement } from "@/domain/models/Vente";
import { ModePaiementBadge } from "./VenteBadges";

interface VentePaymentDistributionProps {
  paiements: Record<ModePaiement, number>;
}

// Helper pour formater les montants longs
const formatCompactPrice = (price: number) => {
  if (price === 0) return "0 FCFA";
  if (price >= 1_000_000) return `${(price / 1_000_000).toFixed(1)}M FCFA`;
  if (price >= 1_000) return `${(price / 1_000).toFixed(0)}k FCFA`;
  return formatPrice(price);
};

export const VentePaymentDistribution = ({ paiements }: VentePaymentDistributionProps) => {
  const hasPayments = Object.values(paiements).some(montant => montant > 0);

  if (!hasPayments) {
    return (
      <div style={{ 
        background: "var(--surface)", 
        border: "1px solid var(--border)", 
        borderRadius: 12, 
        padding: "16px 20px",
        textAlign: "center",
        color: "var(--text-3)",
      }}>
        <CreditCard size={18} style={{ marginRight: 8, verticalAlign: "middle" }} />
        Aucun paiement enregistré
      </div>
    );
  }

  return (
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", 
      gap: 12, 
      background: "var(--surface)", 
      border: "1px solid var(--border)", 
      borderRadius: 12, 
      padding: "16px 20px",
      alignItems: "center",
    }}>
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: 8,
        gridColumn: "1 / -1", // Occupe toute la largeur sur la première ligne
        borderBottom: "1px solid var(--border)",
        paddingBottom: 12,
        marginBottom: 4,
      }}>
        <CreditCard size={18} color="var(--text-3)" />
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>
          Répartition des paiements
        </span>
      </div>
      
      {Object.entries(paiements).map(([mode, montant]) => (
        <div 
          key={mode} 
          style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: 8,
            padding: "4px 0",
          }}
        >
          <ModePaiementBadge mode={mode as ModePaiement} />
          <span style={{ 
            fontSize: 13, 
            fontWeight: 600, 
            color: montant > 0 ? "var(--text-1)" : "var(--text-3)",
            whiteSpace: "nowrap",
          }}>
            {formatCompactPrice(montant)}
          </span>
        </div>
      ))}
    </div>
  );
};