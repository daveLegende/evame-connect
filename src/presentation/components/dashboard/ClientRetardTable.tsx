// src/presentation/components/dashboard/ClientRetardTable.tsx
import React from 'react';
import { Clock } from 'lucide-react';
import { ClientRetard } from '@/domain/models/Others';

interface ClientRetardTableProps {
  clients: ClientRetard[];
  total: number;
}

const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n);

const retardColor = (jours: number) => {
  if (jours >= 30) return "var(--danger)";
  if (jours >= 10) return "var(--warning)";
  return "var(--success)";
};

const retardBg = (jours: number) => {
  if (jours >= 30) return "var(--danger-light)";
  if (jours >= 10) return "var(--warning-light)";
  return "var(--success-light)";
};

export function ClientRetardTable({ clients, total }: ClientRetardTableProps) {
  const retardGrave = clients.filter(c => c.joursRetard >= 30).length;

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-xl, 16px)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: 0 }}>
          Clients en retard
        </p>
        <span
          style={{
            background: retardGrave >= 2 ? "var(--danger-light)" : "var(--warning-light)",
            color: retardGrave >= 2 ? "var(--danger)" : "var(--warning)",
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 9px",
            borderRadius: 20,
          }}
        >
          {clients.length} clients · {fmt(total)} FCFA
        </span>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
              {["Client", "Retard", "Montant dû"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "8px 16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "var(--text-3)",
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.sort((a, b) => b.joursRetard - a.joursRetard).map((client, i) => (
              <tr
                key={client.id}
                style={{
                  borderBottom: i < clients.length - 1 ? "1px solid var(--border)" : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "10px 16px", fontWeight: 500, color: "var(--text-1)" }}>
                  {client.nom}
                </td>
                <td style={{ padding: "10px 16px" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      background: retardBg(client.joursRetard),
                      color: retardColor(client.joursRetard),
                      borderRadius: 20,
                      padding: "3px 9px",
                      fontWeight: 600,
                      fontSize: 11.5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Clock size={11} />
                    {client.joursRetard}j
                  </span>
                </td>
                <td
                  style={{
                    padding: "10px 16px",
                    fontWeight: 600,
                    color: "var(--text-1)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {fmt(client.montantDu)} FCFA
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}