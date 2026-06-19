// src/presentation/pages/clients/components/ClientDetailModal.tsx
import { Client } from "@/domain/models/Client";
import { StatusBadge, ClientTypeBadge } from "./ClientBadge";

interface ClientDetailModalProps {
  client: Client | null;
  onClose: () => void;
}

export const ClientDetailModal = ({ client, onClose }: ClientDetailModalProps) => {
  if (!client) return null;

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
          ✕
        </button>

        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
            {client.nom} {client.prenom}
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>ID: {client.id}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Email</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{client.email}</p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Téléphone</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{client.telephone}</p>
            </div>
          </div>

          <div>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Adresse</p>
            <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
              {client.adresse}, {client.ville}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Type</p>
              <ClientTypeBadge type={client.typeClient} />
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Statut</p>
              <StatusBadge status={client.statut} />
            </div>
          </div>

          <div>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date de création</p>
            <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
              {new Date(client.dateCreation).toLocaleDateString('fr-FR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>

          {client.numeroPiece && (
            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Numéro de pièce</p>
              <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{client.numeroPiece}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};