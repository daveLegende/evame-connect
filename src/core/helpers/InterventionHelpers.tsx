// src/presentation/pages/interventions/helpers/interventionHelpers.ts
import { Intervention, StatutIntervention, TypeIntervention } from "@/domain/models/Intervention";

export const formatDate = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatDateTime = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const calculateInterventionStats = (interventions: Intervention[]) => {
  const total = interventions.length;
  const nouvelles = interventions.filter(i => i.statut === 'nouvelle').length;
  const enTraitement = interventions.filter(i => i.statut === 'en_traitement').length;
  const terminees = interventions.filter(i => i.statut === 'terminee').length;
  const annulees = interventions.filter(i => i.statut === 'annulee').length;
  const urgentes = interventions.filter(i => i.type === 'urgence').length;
  const hautePriorite = interventions.filter(i => i.priorite === 'haute').length;
  const termineesList = interventions.filter(i => i.statut === 'terminee' && i.dateFinReelle);
  const tempsMoyen = termineesList.length > 0
    ? termineesList.reduce((sum, i) => {
        const start = new Date(i.date);
        const end = new Date(i.dateFinReelle!);
        return sum + (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
      }, 0) / termineesList.length
    : 0;
  return { total, nouvelles, enTraitement, terminees, annulees, urgentes, hautePriorite, tempsMoyen, tauxResolution: total > 0 ? Math.round((terminees / total) * 100) : 0 };
};

export const filterInterventions = (interventions: Intervention[], searchQuery: string, filters: any) => {
  let result = interventions;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(i =>
      i.motoImmatriculation?.toLowerCase().includes(q) ||
      i.type.toLowerCase().includes(q) ||
      i.technicien?.nom.toLowerCase().includes(q) ||
      i.technicien?.prenom.toLowerCase().includes(q)
    );
  }
  if (filters.statut) result = result.filter(i => i.statut === filters.statut);
  if (filters.type) result = result.filter(i => i.type === filters.type);
  if (filters.priorite) result = result.filter(i => i.priorite === filters.priorite);
  if (filters.technicien) result = result.filter(i => i.technicien?.nom.toLowerCase().includes(filters.technicien.toLowerCase()) || i.technicien?.prenom.toLowerCase().includes(filters.technicien.toLowerCase()));
  if (filters.client) result = result.filter(i => i.clientNom.toLowerCase().includes(filters.client.toLowerCase()));
  if (filters.dateDebut) result = result.filter(i => i.date >= filters.dateDebut);
  if (filters.dateFin) result = result.filter(i => i.date <= filters.dateFin);
  return result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};