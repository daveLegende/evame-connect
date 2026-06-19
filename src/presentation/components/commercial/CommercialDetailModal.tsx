// src/presentation/pages/commerciaux/components/CommercialDetailModal.tsx
import { Commercial } from "@/domain/models/Commercial";
import { StatusBadge } from "./CommercialBadges";
import { X } from "lucide-react";

interface CommercialDetailModalProps {
  commercial: Commercial | null;
  onClose: () => void;
  formatCurrency: (amount: number) => string;
  getPerformanceColor: (commercial: Commercial) => string;
}

export const CommercialDetailModal = ({
  commercial,
  onClose,
  formatCurrency,
  getPerformanceColor,
}: CommercialDetailModalProps) => {
  if (!commercial) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 50,
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(4px)",
        }}
        onClick={onClose}
      />
      <div style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 51,
        background: "var(--surface)",
        borderRadius: "var(--radius-lg)",
        padding: 32,
        width: "90%",
        maxWidth: 600,
        maxHeight: "90vh",
        overflow: "auto",
        boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)" }}>
                {commercial.matricule}
              </span>
              <StatusBadge actif={commercial.actif} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: "4px 0 0" }}>
              {commercial.prenom} {commercial.nom}
            </h2>
          </div>
          <button onClick={onClose} style={{ padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Email</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{commercial.email}</div>
          </div>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Téléphone</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{commercial.telephone}</div>
          </div>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Secteur</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{commercial.secteur}</div>
          </div>
          <div style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Date d'embauche</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
              {new Date(commercial.dateEmbauche).toLocaleDateString('fr-FR')}
            </div>
          </div>
        </div>

        <div style={{ padding: 16, background: "var(--surface-2)", borderRadius: "var(--radius-md)", marginBottom: 20 }}>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: "0 0 12px" }}>Performances</h4>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)" }}>
                {commercial.performances?.ventes || 0}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>Ventes</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)" }}>
                {commercial.performances?.leasing || 0}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>Leasing</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--brand)" }}>
                {formatCurrency(commercial.performances?.total || 0)}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>CA total</div>
            </div>
          </div>
        </div>

        <div style={{ padding: 16, background: "var(--surface-2)", borderRadius: "var(--radius-md)" }}>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: "0 0 12px" }}>Objectif annuel</h4>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>Progression</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: getPerformanceColor(commercial) }}>
              {Math.round(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100)}%
            </span>
          </div>
          <div style={{ width: "100%", height: 8, borderRadius: 4, background: "var(--border)", overflow: "hidden" }}>
            <div style={{
              width: `${Math.min(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100, 100)}%`,
              height: "100%",
              background: getPerformanceColor(commercial),
              borderRadius: 4,
              transition: "width 0.3s ease",
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "var(--text-3)" }}>
            <span>0 FCFA</span>
            <span>{formatCurrency(commercial.objectif?.annuel || 0)}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
          <button style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Modifier
          </button>
          <button onClick={onClose} style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            Fermer
          </button>
        </div>
      </div>
    </>
  );
};