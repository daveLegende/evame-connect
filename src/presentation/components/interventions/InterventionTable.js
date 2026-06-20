import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
import { StatusBadge, TypeBadge, PriorityBadge } from "./InterventionBadges";
import { formatDate } from "@/core/helpers/InterventionHelpers";
import { User, Bike, Phone, Eye, Edit, Trash2, MessageSquare, CheckCircle, X, Check, AlertCircle } from "lucide-react";
const CommentModal = ({ intervention, onClose, onSubmit, isSubmitting }) => {
    const [comment, setComment] = useState("");
    if (!intervention)
        return null;
    return (_jsxs(_Fragment, { children: [_jsx("div", { style: { position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }, onClick: onClose }), _jsxs("div", { style: { position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 1001, background: "var(--surface)", borderRadius: 16, padding: 32, width: "90%", maxWidth: 500, maxHeight: "80vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }, children: [_jsxs("h3", { style: { fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0, display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(MessageSquare, { size: 20, color: "var(--brand)" }), "Ajouter un commentaire"] }), _jsx("button", { onClick: onClose, style: { padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }, children: _jsx(X, { size: 24 }) })] }), _jsxs("div", { style: { marginBottom: 16 }, children: [_jsx("p", { style: { fontSize: 13, color: "var(--text-2)", margin: 0 }, children: intervention.clientNom }), _jsxs("p", { style: { fontSize: 12, color: "var(--text-3)", margin: "4px 0 0" }, children: [intervention.motoModele, " ", intervention.motoImmatriculation && `(${intervention.motoImmatriculation})`] })] }), _jsx("textarea", { value: comment, onChange: (e) => setComment(e.target.value), placeholder: "Saisissez votre commentaire...", rows: 4, style: {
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
                        } }), _jsxs("div", { style: { display: "flex", gap: 8, marginTop: 16 }, children: [_jsx("button", { onClick: onClose, style: { flex: 1, padding: "10px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }, children: "Annuler" }), _jsxs("button", { onClick: () => onSubmit(comment), disabled: !comment.trim() || isSubmitting, style: {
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
                                }, children: [isSubmitting ? (_jsx("div", { style: { width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" } })) : (_jsx(MessageSquare, { size: 16 })), isSubmitting ? "Envoi..." : "Ajouter le commentaire"] })] })] })] }));
};
const StatusModal = ({ intervention, onClose, onSubmit, isSubmitting }) => {
    const [selectedStatus, setSelectedStatus] = useState(intervention?.statut || "nouvelle");
    if (!intervention)
        return null;
    const statusOptions = [
        { value: "nouvelle", label: "Nouvelle", color: "var(--brand)", icon: _jsx(AlertCircle, { size: 16 }) },
        { value: "en_traitement", label: "En traitement", color: "var(--warning)", icon: _jsx(Edit, { size: 16 }) },
        { value: "terminee", label: "Terminée", color: "var(--success)", icon: _jsx(CheckCircle, { size: 16 }) },
        { value: "annulee", label: "Annulée", color: "var(--danger)", icon: _jsx(X, { size: 16 }) },
    ];
    return (_jsxs(_Fragment, { children: [_jsx("div", { style: { position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }, onClick: onClose }), _jsxs("div", { style: { position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 1001, background: "var(--surface)", borderRadius: 16, padding: 32, width: "90%", maxWidth: 450, maxHeight: "80vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }, children: [_jsxs("h3", { style: { fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0, display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(CheckCircle, { size: 20, color: "var(--brand)" }), "Changer le statut"] }), _jsx("button", { onClick: onClose, style: { padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }, children: _jsx(X, { size: 24 }) })] }), _jsxs("div", { style: { marginBottom: 16 }, children: [_jsx("p", { style: { fontSize: 13, color: "var(--text-2)", margin: 0 }, children: intervention.clientNom }), _jsxs("p", { style: { fontSize: 12, color: "var(--text-3)", margin: "4px 0 0" }, children: ["Statut actuel: ", _jsx(StatusBadge, { status: intervention.statut })] })] }), _jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: statusOptions.map((option) => (_jsxs("button", { onClick: () => setSelectedStatus(option.value), style: {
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
                            }, children: [_jsx("span", { style: { color: option.color }, children: option.icon }), _jsx("span", { style: { fontSize: 13, fontWeight: selectedStatus === option.value ? 600 : 500, color: "var(--text-1)" }, children: option.label }), selectedStatus === option.value && (_jsx("span", { style: { marginLeft: "auto", color: option.color }, children: _jsx(Check, { size: 16 }) }))] }, option.value))) }), _jsxs("div", { style: { display: "flex", gap: 8, marginTop: 16 }, children: [_jsx("button", { onClick: onClose, style: { flex: 1, padding: "10px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }, children: "Annuler" }), _jsxs("button", { onClick: () => onSubmit(selectedStatus), disabled: selectedStatus === intervention.statut || isSubmitting, style: {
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
                                }, children: [isSubmitting ? (_jsx("div", { style: { width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" } })) : (_jsx(CheckCircle, { size: 16 })), isSubmitting ? "Mise à jour..." : "Changer le statut"] })] })] })] }));
};
// ─── Table principale ─────────────────────────────────────────────────────────
export const InterventionTable = ({ interventions, onView, onAddComment, onChangeStatus, onDelete, isUpdating = false }) => {
    const [commentModal, setCommentModal] = useState({ open: false, intervention: null });
    const [statusModal, setStatusModal] = useState({ open: false, intervention: null });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const handleAddComment = async (intervention) => {
        setCommentModal({ open: true, intervention });
    };
    const handleChangeStatus = async (intervention) => {
        setStatusModal({ open: true, intervention });
    };
    const handleDelete = async (id) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cette intervention ?")) {
            try {
                await onDelete(id);
            }
            catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };
    if (interventions.length === 0) {
        return (_jsxs("div", { style: { padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }, children: [_jsx("div", { style: { fontSize: 40, marginBottom: 8 }, children: "\uD83D\uDD27" }), _jsx("p", { style: { fontSize: 14, margin: 0 }, children: "Aucune intervention trouv\u00E9e" })] }));
    }
    return (_jsxs(_Fragment, { children: [_jsx("div", { style: { overflowX: "auto" }, children: _jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 13 }, children: [_jsx("thead", { children: _jsxs("tr", { style: { background: "var(--bg)", borderBottom: "1px solid var(--border)" }, children: [_jsx("th", { style: { padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }, children: "Client / Moto" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Probl\u00E8me" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Type" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Priorit\u00E9" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Technicien" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Date" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Statut" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 160 }, children: "Actions" })] }) }), _jsx("tbody", { children: interventions.map((intervention, index) => (_jsxs("tr", { style: { borderBottom: index < interventions.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s", background: intervention.priorite === 'haute' ? "var(--danger-light)" : "transparent" }, onMouseEnter: (e) => { if (intervention.priorite !== 'haute')
                                    e.currentTarget.style.background = "var(--bg)"; }, onMouseLeave: (e) => { if (intervention.priorite !== 'haute')
                                    e.currentTarget.style.background = "transparent"; }, children: [_jsx("td", { style: { padding: "12px 16px" }, children: _jsxs("div", { children: [_jsxs("div", { style: { fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }, children: [_jsx(User, { size: 14, color: "var(--text-3)" }), " ", intervention.clientNom] }), _jsxs("div", { style: { fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }, children: [_jsx(Bike, { size: 12, color: "var(--text-3)" }), " ", intervention.motoModele, intervention.motoImmatriculation && _jsxs("span", { style: { color: "var(--text-3)", marginLeft: 4 }, children: ["(", intervention.motoImmatriculation, ")"] })] }), _jsxs("div", { style: { fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }, children: [_jsx(Phone, { size: 11, color: "var(--text-3)" }), " ", intervention.clientTel] })] }) }), _jsxs("td", { style: { padding: "12px 16px" }, children: [_jsx("div", { style: { fontSize: 12, color: "var(--text-1)", maxWidth: 180 }, children: intervention.probleme.length > 40 ? `${intervention.probleme.substring(0, 40)}...` : intervention.probleme }), intervention.commentaire && _jsxs("div", { style: { fontSize: 10, color: "var(--text-3)", marginTop: 2 }, children: ["\uD83D\uDCAC ", intervention.commentaire.length > 30 ? `${intervention.commentaire.substring(0, 30)}...` : intervention.commentaire] })] }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsx(TypeBadge, { type: intervention.type }) }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsx(PriorityBadge, { priority: intervention.priorite }) }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsxs("div", { style: { fontSize: 12, color: "var(--text-1)" }, children: [intervention.technicien?.nom, " ", intervention.technicien?.prenom || "Non assigné"] }) }), _jsxs("td", { style: { padding: "12px 16px", textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 11, color: "var(--text-1)" }, children: formatDate(intervention.date) }), intervention.dateFinPrevue && _jsxs("div", { style: { fontSize: 10, color: "var(--text-3)" }, children: ["Fin pr\u00E9vue: ", formatDate(intervention.dateFinPrevue)] })] }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsx(StatusBadge, { status: intervention.statut }) }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsxs("div", { style: { display: "flex", gap: 4, justifyContent: "center", flexWrap: "wrap" }, children: [_jsx("button", { onClick: () => onView(intervention), style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }, title: "Voir d\u00E9tails", children: _jsx(Eye, { size: 16 }) }), _jsx("button", { onClick: () => handleAddComment(intervention), style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }, title: "Ajouter un commentaire", children: _jsx(MessageSquare, { size: 16 }) }), _jsx("button", { onClick: () => handleChangeStatus(intervention), style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }, title: "Changer le statut", children: _jsx(CheckCircle, { size: 16 }) }), _jsx("button", { onClick: () => handleDelete(intervention.id), style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--danger)", cursor: "pointer" }, title: "Supprimer", children: _jsx(Trash2, { size: 16 }) })] }) })] }, intervention.id))) })] }) }), _jsx(CommentModal, { intervention: commentModal.intervention, onClose: () => setCommentModal({ open: false, intervention: null }), onSubmit: async (comment) => {
                    if (!commentModal.intervention)
                        return;
                    setIsSubmitting(true);
                    try {
                        await onAddComment(commentModal.intervention.id, comment);
                        setCommentModal({ open: false, intervention: null });
                    }
                    catch (error) {
                        console.error("Erreur lors de l'ajout du commentaire:", error);
                    }
                    finally {
                        setIsSubmitting(false);
                    }
                }, isSubmitting: isSubmitting }), _jsx(StatusModal, { intervention: statusModal.intervention, onClose: () => setStatusModal({ open: false, intervention: null }), onSubmit: async (status) => {
                    if (!statusModal.intervention)
                        return;
                    setIsSubmitting(true);
                    try {
                        await onChangeStatus(statusModal.intervention.id, status);
                        setStatusModal({ open: false, intervention: null });
                    }
                    catch (error) {
                        console.error("Erreur lors du changement de statut:", error);
                    }
                    finally {
                        setIsSubmitting(false);
                    }
                }, isSubmitting: isSubmitting }), _jsx("style", { children: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      ` })] }));
};
