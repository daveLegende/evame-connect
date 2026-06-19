// src/presentation/pages/clients/components/ClientTable.tsx
import { Client } from "@/domain/models/Client";
import { StatusBadge, ClientTypeBadge } from "./ClientBadge";
import { Eye, Edit, Trash2 } from "lucide-react";

interface ClientTableProps {
  clients: Client[];
  onView: (client: Client) => void;
}

export const ClientTable = ({ clients, onView }: ClientTableProps) => {
  if (clients.length === 0) {
    return (
      <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>👤</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucun client trouvé</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Client</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Contact</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Localisation</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Type</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Statut</th>
            <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client, index) => (
            <tr
              key={client.id}
              style={{
                borderBottom: index < clients.length - 1 ? "1px solid var(--border)" : "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <td style={{ padding: "12px 16px" }}>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                    {client.nom} {client.prenom}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                    ID: {client.id.slice(0, 8)}
                  </div>
                </div>
              </td>
              <td style={{ padding: "12px 16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                    <Mail size={13} color="var(--text-3)" />
                    {client.email}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                    <Phone size={13} color="var(--text-3)" />
                    {client.telephone}
                  </div>
                </div>
              </td>
              <td style={{ padding: "12px 16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                  <MapPin size={13} color="var(--text-3)" />
                  {client.ville}
                </div>
                {client.adresse && (
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                    {client.adresse}
                  </div>
                )}
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <ClientTypeBadge type={client.typeClient} />
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <StatusBadge status={client.statut} />
              </td>
              <td style={{ padding: "12px 16px", textAlign: "center" }}>
                <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                  <button
                    onClick={() => onView(client)}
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

// Imports manquants
import { Mail, Phone, MapPin } from "lucide-react";