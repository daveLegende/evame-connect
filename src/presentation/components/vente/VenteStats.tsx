// src/presentation/pages/ventes/components/VenteStats.tsx
import { ShoppingCart, CheckCircle, Clock, FileSignature, DollarSign, TrendingUp, Banknote } from "lucide-react";
import { formatPrice } from "@/core/helpers/VenteHelpers";

interface VenteStatsProps {
  stats: {
    total: number;
    payees: number;
    enAttente: number;
    enLeasing: number;
    montantTotal: number;
    panierMoyen: number;
    comptant: number;
    leasing: number;
  };
}

// Helper pour formater les montants longs
const formatCompactPrice = (price: number) => {
  if (price >= 1_000_000) return `${(price / 1_000_000).toFixed(1)} M FCFA`;
  if (price >= 1_000) return `${(price / 1_000).toFixed(0)} k FCFA`;
  return formatPrice(price);
};

export const VenteStats = ({ stats }: VenteStatsProps) => {
  const items = [
    { label: "Total ventes", value: stats.total, icon: <ShoppingCart size={18} />, color: "var(--brand)" },
    { label: "Payées", value: stats.payees, icon: <CheckCircle size={18} />, color: "var(--success)" },
    { label: "En attente", value: stats.enAttente, icon: <Clock size={18} />, color: "var(--warning)" },
    { label: "En leasing", value: stats.enLeasing, icon: <FileSignature size={18} />, color: "var(--brand)" },
    { label: "CA total", value: formatCompactPrice(stats.montantTotal), icon: <DollarSign size={18} />, color: "var(--purple)" },
    { label: "Panier moyen", value: formatCompactPrice(stats.panierMoyen), icon: <TrendingUp size={18} />, color: "var(--success)" },
    { label: "Comptant", value: stats.comptant, icon: <Banknote size={18} />, color: "var(--success)" },
    { label: "Leasing", value: stats.leasing, icon: <FileSignature size={18} />, color: "var(--brand)" },
  ];

  return (
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", 
      gap: 12 
    }}>
      {items.map((stat, index) => (
        <div 
          key={index} 
          style={{ 
            background: "var(--surface)", 
            border: "1px solid var(--border)", 
            borderRadius: 12, 
            padding: "12px 16px", 
            display: "flex", 
            alignItems: "center", 
            gap: 10,
            minWidth: 0, // Permet au contenu de se réduire
            overflow: "hidden", // Cache le débordement
          }}
        >
          <div style={{ 
            width: 36, 
            height: 36, 
            borderRadius: 8, 
            background: `${stat.color}18`, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            color: stat.color,
            flexShrink: 0, // Empêche l'icône de rétrécir
          }}>
            {stat.icon}
          </div>
          <div style={{ 
            minWidth: 0, // Permet au texte de se réduire
            overflow: "hidden", // Cache le débordement
          }}>
            <p style={{ 
              fontSize: 16, 
              fontWeight: 700, 
              color: "var(--text-1)", 
              margin: 0,
              whiteSpace: "nowrap", // Empêche le texte de passer à la ligne
              overflow: "hidden",
              textOverflow: "ellipsis", // Ajoute "..." si le texte est trop long
            }}>
              {stat.value}
            </p>
            <p style={{ 
              fontSize: 10, 
              color: "var(--text-3)", 
              margin: 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
              {stat.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};