// src/presentation/components/dashboard/DelayedClientsTable.tsx
import { Clock, CheckCircle } from "lucide-react";

interface ClientRetard {
  id: string;
  nom: string;
  joursRetard: number;
  montantDu: number;
}

interface DelayedClientsTableProps {
  clients: ClientRetard[];
  totalRetard: number;
  retardGrave: number;
  fmt: (value: number) => string;
  retardColor: (jours: number) => string;
  retardBg: (jours: number) => string;
}

export const DelayedClientsTable = ({ 
  clients, 
  totalRetard, 
  retardGrave, 
  fmt, 
  retardColor, 
  retardBg 
}: DelayedClientsTableProps) => {
  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl, 16px)",
      overflow: "hidden",
    }}>
      <div style={{
        padding: "14px 20px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: 0 }}>
          Clients en retard
        </p>
        <span style={{
          background: retardGrave >= 2 ? "var(--danger-light)" : "var(--warning-light)",
          color: retardGrave >= 2 ? "var(--danger)" : "var(--warning)",
          fontSize: 11,
          fontWeight: 700,
          padding: "3px 9px",
          borderRadius: 20,
        }}>
          {clients.length} clients · {fmt(totalRetard)} FCFA
        </span>
      </div>

      {clients.length > 0 ? (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
                <th style={{ padding: "8px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11 }}>Client</th>
                <th style={{ padding: "8px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11 }}>Retard</th>
                <th style={{ padding: "8px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11 }}>Montant dû</th>
              </tr>
            </thead>
            <tbody>
              {clients
                .sort((a: ClientRetard, b: ClientRetard) => b.joursRetard - a.joursRetard)
                .map((client: ClientRetard, i: number) => (
                  <tr key={client.id} style={{
                    borderBottom: i < clients.length - 1 ? "1px solid var(--border)" : "none",
                  }}>
                    <td style={{ padding: "10px 16px", fontWeight: 500, color: "var(--text-1)" }}>
                      {client.nom}
                    </td>
                    <td style={{ padding: "10px 16px" }}>
                      <span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        background: retardBg(client.joursRetard),
                        color: retardColor(client.joursRetard),
                        borderRadius: 20,
                        padding: "3px 9px",
                        fontWeight: 600,
                        fontSize: 11.5,
                      }}>
                        <Clock size={11} />
                        {client.joursRetard}j
                      </span>
                    </td>
                    <td style={{
                      padding: "10px 16px",
                      fontWeight: 600,
                      color: "var(--text-1)",
                      textAlign: "right",
                      whiteSpace: "nowrap",
                    }}>
                      {fmt(client.montantDu)} FCFA
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: 30, color: "var(--text-3)" }}>
          <CheckCircle size={24} color="var(--success)" style={{ marginBottom: 8 }} />
          <p>Aucun client en retard</p>
        </div>
      )}
    </div>
  );
};