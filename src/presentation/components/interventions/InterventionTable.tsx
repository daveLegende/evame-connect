// // src/presentation/pages/interventions/components/InterventionTable.tsx
// import { Intervention } from "@/domain/models/Intervention";
// import { StatusBadge, TypeBadge, PriorityBadge } from "./InterventionBadges";
// import { formatDate } from "@/core/helpers/InterventionHelpers";
// import { User, Bike, Phone, Eye, Edit, Trash2 } from "lucide-react";

// interface InterventionTableProps {
//   interventions: Intervention[];
//   onView: (intervention: Intervention) => void;
// }

// export const InterventionTable = ({ interventions, onView }: InterventionTableProps) => {
//   if (interventions.length === 0) {
//     return (
//       <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
//         <div style={{ fontSize: 40, marginBottom: 8 }}>🔧</div>
//         <p style={{ fontSize: 14, margin: 0 }}>Aucune intervention trouvée</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ overflowX: "auto" }}>
//       <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
//         <thead>
//           <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
//             <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }}>Client / Moto</th>
//             <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Problème</th>
//             <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Type</th>
//             <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Priorité</th>
//             <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Technicien</th>
//             <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Date</th>
//             <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Statut</th>
//             <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {interventions.map((intervention, index) => (
//             <tr key={intervention.id} style={{ borderBottom: index < interventions.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s", background: intervention.priorite === 'haute' ? "var(--danger-light)" : "transparent" }}
//               onMouseEnter={(e) => { if (intervention.priorite !== 'haute') e.currentTarget.style.background = "var(--bg)"; }}
//               onMouseLeave={(e) => { if (intervention.priorite !== 'haute') e.currentTarget.style.background = "transparent"; }}>
//               <td style={{ padding: "12px 16px" }}>
//                 <div>
//                   <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
//                     <User size={14} color="var(--text-3)" /> {intervention.clientNom}
//                   </div>
//                   <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
//                     <Bike size={12} color="var(--text-3)" /> {intervention.motoModele}
//                     {intervention.motoImmatriculation && <span style={{ color: "var(--text-3)", marginLeft: 4 }}>({intervention.motoImmatriculation})</span>}
//                   </div>
//                   <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
//                     <Phone size={11} color="var(--text-3)" /> {intervention.clientTel}
//                   </div>
//                 </div>
//               </td>
//               <td style={{ padding: "12px 16px" }}>
//                 <div style={{ fontSize: 12, color: "var(--text-1)", maxWidth: 180 }}>
//                   {intervention.probleme.length > 40 ? `${intervention.probleme.substring(0, 40)}...` : intervention.probleme}
//                 </div>
//                 {intervention.commentaire && <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>💬 {intervention.commentaire.length > 30 ? `${intervention.commentaire.substring(0, 30)}...` : intervention.commentaire}</div>}
//               </td>
//               <td style={{ padding: "12px 16px", textAlign: "center" }}><TypeBadge type={intervention.type} /></td>
//               <td style={{ padding: "12px 16px", textAlign: "center" }}><PriorityBadge priority={intervention.priorite} /></td>
//               <td style={{ padding: "12px 16px", textAlign: "center" }}>
//                 <div style={{ fontSize: 12, color: "var(--text-1)" }}>{intervention.technicien?.nom} {intervention.technicien?.prenom || "Non assigné"}</div>
//               </td>
//               <td style={{ padding: "12px 16px", textAlign: "center" }}>
//                 <div style={{ fontSize: 11, color: "var(--text-1)" }}>{formatDate(intervention.date)}</div>
//                 {intervention.dateFinPrevue && <div style={{ fontSize: 10, color: "var(--text-3)" }}>Fin prévue: {formatDate(intervention.dateFinPrevue)}</div>}
//               </td>
//               <td style={{ padding: "12px 16px", textAlign: "center" }}><StatusBadge status={intervention.statut} /></td>
//               <td style={{ padding: "12px 16px", textAlign: "center" }}>
//                 <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
//                   <button onClick={() => onView(intervention)} style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} title="Voir détails"><Eye size={16} /></button>
//                   <button style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} title="Modifier"><Edit size={16} /></button>
//                   <button style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--danger)", cursor: "pointer" }} title="Supprimer"><Trash2 size={16} /></button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };


// src/presentation/pages/interventions/components/InterventionTable.tsx
import { useState } from "react";
import { Intervention, StatutIntervention } from "@/domain/models/Intervention";
import { StatusBadge, TypeBadge, PriorityBadge } from "./InterventionBadges";
import { formatDate } from "@/core/helpers/InterventionHelpers";
import { User, Bike, Phone, Eye, Edit, Trash2, MessageSquare, CheckCircle, X, Check, AlertCircle } from "lucide-react";

interface InterventionTableProps {
  interventions: Intervention[];
  onView: (intervention: Intervention) => void;
  onAddComment: (interventionId: string, comment: string) => Promise<void>;
  onChangeStatus: (interventionId: string, status: StatutIntervention) => Promise<void>;
  onDelete: (interventionId: string) => Promise<void>;
  isUpdating?: boolean;
}

// ─── Modals ──────────────────────────────────────────────────────────────────

interface CommentModalProps {
  intervention: Intervention | null;
  onClose: () => void;
  onSubmit: (comment: string) => void;
  isSubmitting: boolean;
}

const CommentModal = ({ intervention, onClose, onSubmit, isSubmitting }: CommentModalProps) => {
  const [comment, setComment] = useState("");

  if (!intervention) return null;

  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 1001, background: "var(--surface)", borderRadius: 16, padding: 32, width: "90%", maxWidth: 500, maxHeight: "80vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
            <MessageSquare size={20} color="var(--brand)" />
            Ajouter un commentaire
          </h3>
          <button onClick={onClose} style={{ padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0 }}>
            {intervention.clientNom}
          </p>
          <p style={{ fontSize: 12, color: "var(--text-3)", margin: "4px 0 0" }}>
            {intervention.motoModele} {intervention.motoImmatriculation && `(${intervention.motoImmatriculation})`}
          </p>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Saisissez votre commentaire..."
          rows={4}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: 8,
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--text-1)",
            fontSize: 13,
            outline: "none",
            resize: "vertical",
            fontFamily: "inherit",
          }}
        />

        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button
            onClick={onClose}
            style={{ flex: 1, padding: "10px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}
          >
            Annuler
          </button>
          <button
            onClick={() => onSubmit(comment)}
            disabled={!comment.trim() || isSubmitting}
            style={{
              flex: 2,
              padding: "10px",
              borderRadius: 8,
              border: "none",
              background: comment.trim() && !isSubmitting ? "var(--brand)" : "var(--border)",
              color: comment.trim() && !isSubmitting ? "white" : "var(--text-3)",
              fontSize: 13,
              fontWeight: 600,
              cursor: comment.trim() && !isSubmitting ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {isSubmitting ? (
              <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <MessageSquare size={16} />
            )}
            {isSubmitting ? "Envoi..." : "Ajouter le commentaire"}
          </button>
        </div>
      </div>
    </>
  );
};

interface StatusModalProps {
  intervention: Intervention | null;
  onClose: () => void;
  onSubmit: (status: StatutIntervention) => void;
  isSubmitting: boolean;
}

const StatusModal = ({ intervention, onClose, onSubmit, isSubmitting }: StatusModalProps) => {
  const [selectedStatus, setSelectedStatus] = useState<StatutIntervention>(intervention?.statut || "nouvelle");

  if (!intervention) return null;

  const statusOptions: { value: StatutIntervention; label: string; color: string; icon: React.ReactNode }[] = [
    { value: "nouvelle", label: "Nouvelle", color: "var(--brand)", icon: <AlertCircle size={16} /> },
    { value: "en_traitement", label: "En traitement", color: "var(--warning)", icon: <Edit size={16} /> },
    { value: "terminee", label: "Terminée", color: "var(--success)", icon: <CheckCircle size={16} /> },
    { value: "annulee", label: "Annulée", color: "var(--danger)", icon: <X size={16} /> },
  ];

  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 1001, background: "var(--surface)", borderRadius: 16, padding: 32, width: "90%", maxWidth: 450, maxHeight: "80vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
            <CheckCircle size={20} color="var(--brand)" />
            Changer le statut
          </h3>
          <button onClick={onClose} style={{ padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0 }}>
            {intervention.clientNom}
          </p>
          <p style={{ fontSize: 12, color: "var(--text-3)", margin: "4px 0 0" }}>
            Statut actuel: <StatusBadge status={intervention.statut} />
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setSelectedStatus(option.value)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                borderRadius: 8,
                border: selectedStatus === option.value ? `2px solid ${option.color}` : "1px solid var(--border)",
                background: selectedStatus === option.value ? `${option.color}10` : "transparent",
                cursor: "pointer",
                transition: "all 0.2s",
                width: "100%",
              }}
            >
              <span style={{ color: option.color }}>{option.icon}</span>
              <span style={{ fontSize: 13, fontWeight: selectedStatus === option.value ? 600 : 500, color: "var(--text-1)" }}>
                {option.label}
              </span>
              {selectedStatus === option.value && (
                <span style={{ marginLeft: "auto", color: option.color }}>
                  <Check size={16} />
                </span>
              )}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button
            onClick={onClose}
            style={{ flex: 1, padding: "10px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}
          >
            Annuler
          </button>
          <button
            onClick={() => onSubmit(selectedStatus)}
            disabled={selectedStatus === intervention.statut || isSubmitting}
            style={{
              flex: 2,
              padding: "10px",
              borderRadius: 8,
              border: "none",
              background: selectedStatus !== intervention.statut && !isSubmitting ? "var(--brand)" : "var(--border)",
              color: selectedStatus !== intervention.statut && !isSubmitting ? "white" : "var(--text-3)",
              fontSize: 13,
              fontWeight: 600,
              cursor: selectedStatus !== intervention.statut && !isSubmitting ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {isSubmitting ? (
              <div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <CheckCircle size={16} />
            )}
            {isSubmitting ? "Mise à jour..." : "Changer le statut"}
          </button>
        </div>
      </div>
    </>
  );
};

// ─── Table principale ─────────────────────────────────────────────────────────

export const InterventionTable = ({ 
  interventions, 
  onView, 
  onAddComment, 
  onChangeStatus, 
  onDelete,
  isUpdating = false 
}: InterventionTableProps) => {
  const [commentModal, setCommentModal] = useState<{ open: boolean; intervention: Intervention | null }>({ open: false, intervention: null });
  const [statusModal, setStatusModal] = useState<{ open: boolean; intervention: Intervention | null }>({ open: false, intervention: null });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleAddComment = async (intervention: Intervention) => {
    setCommentModal({ open: true, intervention });
  };

  const handleChangeStatus = async (intervention: Intervention) => {
    setStatusModal({ open: true, intervention });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette intervention ?")) {
      try {
        await onDelete(id);
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
      }
    }
  };

  if (interventions.length === 0) {
    return (
      <div style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🔧</div>
        <p style={{ fontSize: 14, margin: 0 }}>Aucune intervention trouvée</p>
      </div>
    );
  }

  return (
    <>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
              <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }}>Client / Moto</th>
              <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Problème</th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Type</th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Priorité</th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Technicien</th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Date</th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }}>Statut</th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 160 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {interventions.map((intervention, index) => (
              <tr key={intervention.id} style={{ borderBottom: index < interventions.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s", background: intervention.priorite === 'haute' ? "var(--danger-light)" : "transparent" }}
                onMouseEnter={(e) => { if (intervention.priorite !== 'haute') e.currentTarget.style.background = "var(--bg)"; }}
                onMouseLeave={(e) => { if (intervention.priorite !== 'haute') e.currentTarget.style.background = "transparent"; }}>
                <td style={{ padding: "12px 16px" }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                      <User size={14} color="var(--text-3)" /> {intervention.clientNom}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                      <Bike size={12} color="var(--text-3)" /> {intervention.motoModele}
                      {intervention.motoImmatriculation && <span style={{ color: "var(--text-3)", marginLeft: 4 }}>({intervention.motoImmatriculation})</span>}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
                      <Phone size={11} color="var(--text-3)" /> {intervention.clientTel}
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: 12, color: "var(--text-1)", maxWidth: 180 }}>
                    {intervention.probleme.length > 40 ? `${intervention.probleme.substring(0, 40)}...` : intervention.probleme}
                  </div>
                  {intervention.commentaire && <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>💬 {intervention.commentaire.length > 30 ? `${intervention.commentaire.substring(0, 30)}...` : intervention.commentaire}</div>}
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}><TypeBadge type={intervention.type} /></td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}><PriorityBadge priority={intervention.priorite} /></td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: 12, color: "var(--text-1)" }}>{intervention.technicien?.nom} {intervention.technicien?.prenom || "Non assigné"}</div>
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "var(--text-1)" }}>{formatDate(intervention.date)}</div>
                  {intervention.dateFinPrevue && <div style={{ fontSize: 10, color: "var(--text-3)" }}>Fin prévue: {formatDate(intervention.dateFinPrevue)}</div>}
                </td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}><StatusBadge status={intervention.statut} /></td>
                <td style={{ padding: "12px 16px", textAlign: "center" }}>
                  <div style={{ display: "flex", gap: 4, justifyContent: "center", flexWrap: "wrap" }}>
                    <button 
                      onClick={() => onView(intervention)} 
                      style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} 
                      title="Voir détails"
                    >
                      <Eye size={16} />
                    </button>
                    <button 
                      onClick={() => handleAddComment(intervention)} 
                      style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} 
                      title="Ajouter un commentaire"
                    >
                      <MessageSquare size={16} />
                    </button>
                    <button 
                      onClick={() => handleChangeStatus(intervention)} 
                      style={{ padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }} 
                      title="Changer le statut"
                    >
                      <CheckCircle size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(intervention.id)} 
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

      {/* Comment Modal */}
      <CommentModal
        intervention={commentModal.intervention}
        onClose={() => setCommentModal({ open: false, intervention: null })}
        onSubmit={async (comment) => {
          if (!commentModal.intervention) return;
          setIsSubmitting(true);
          try {
            await onAddComment(commentModal.intervention.id, comment);
            setCommentModal({ open: false, intervention: null });
          } catch (error) {
            console.error("Erreur lors de l'ajout du commentaire:", error);
          } finally {
            setIsSubmitting(false);
          }
        }}
        isSubmitting={isSubmitting}
      />

      {/* Status Modal */}
      <StatusModal
        intervention={statusModal.intervention}
        onClose={() => setStatusModal({ open: false, intervention: null })}
        onSubmit={async (status) => {
          if (!statusModal.intervention) return;
          setIsSubmitting(true);
          try {
            await onChangeStatus(statusModal.intervention.id, status);
            setStatusModal({ open: false, intervention: null });
          } catch (error) {
            console.error("Erreur lors du changement de statut:", error);
          } finally {
            setIsSubmitting(false);
          }
        }}
        isSubmitting={isSubmitting}
      />

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};