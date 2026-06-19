// src/presentation/pages/ventes/components/VenteSummary.tsx
interface VenteSummaryProps {
  montant: string;
  remise: string;
  modeAchat: string;
  modePaiement: string;
}

export const VenteSummary = ({ montant, remise, modeAchat, modePaiement }: VenteSummaryProps) => {
  if (!montant || Number(montant) <= 0) return null;

  const getModeAchatLabel = (mode: string) => {
    return mode === "comptant" ? "💰 Comptant" : "📄 Leasing";
  };

  const getModePaiementLabel = (mode: string) => {
    const labels: Record<string, string> = {
      especes: "💵 Espèces",
      virement: "🏦 Virement",
      mobile_money: "📱 Mobile Money",
      cheque: "📝 Chèque",
    };
    return labels[mode] || mode;
  };

  return (
    <div style={{ background: "var(--bg)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 16 }}>
      <div>
        <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Total</p>
        <p style={{ fontSize: 20, fontWeight: 700, color: "var(--brand)", margin: 0 }}>{Number(montant).toLocaleString()} FCFA</p>
      </div>
      {remise && Number(remise) > 0 && (
        <>
          <div>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Remise</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--success)", margin: 0 }}>{remise}%</p>
          </div>
          <div>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Net</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: "var(--brand)", margin: 0 }}>
              {(Number(montant) * (1 - Number(remise) / 100)).toLocaleString()} FCFA
            </p>
          </div>
        </>
      )}
      <div>
        <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Mode d'achat</p>
        <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{getModeAchatLabel(modeAchat)}</p>
      </div>
      <div>
        <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>Paiement</p>
        <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{getModePaiementLabel(modePaiement)}</p>
      </div>
    </div>
  );
};