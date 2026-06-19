// src/presentation/components/dashboard/TopItem.tsx
interface TopMoto {
  id: string;
  modele: string;
  quantiteVendue: number;
  ca: number;
}

interface TopCommercial {
  id: string;
  nom: string;
  ventes: number;
  ca: number;
}

type TopItem = TopMoto | TopCommercial;

interface TopItemsProps {
  items: TopItem[];
  type: 'motos' | 'commerciaux';
  labelKey: string;
  fmtCA: (value: number) => string;
}

export const TopItems = ({ items, type, labelKey, fmtCA }: TopItemsProps) => {
  if (!items || items.length === 0) {
    return <div style={{ textAlign: "center", padding: 20, color: "var(--text-3)" }}>Aucune donnée disponible</div>;
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
      {items.map((item: TopItem, index: number) => {
        const label = item[labelKey as keyof TopItem] as string;
        const isMoto = type === 'motos';
        const count = isMoto ? (item as TopMoto).quantiteVendue : (item as TopCommercial).ventes;
        
        return (
          <div key={item.id} style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: index === 0 ? "var(--brand)" : "var(--brand-light)",
              color: index === 0 ? "white" : "var(--brand)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 14,
            }}>
              #{index + 1}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
                {label}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>
                {isMoto 
                  ? `${count} vendues · ${fmtCA(item.ca)} FCFA`
                  : `${count} ventes · ${fmtCA(item.ca)} FCFA`
                }
              </p>
            </div>
            {index === 0 && (
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--brand)",
                background: "var(--brand-light)",
                padding: "2px 10px",
                borderRadius: 12,
              }}>
                🏆 Top
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};