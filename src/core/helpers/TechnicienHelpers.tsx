// src/presentation/pages/techniciens/helpers/technicienHelpers.ts
import { Technicien } from "@/domain/models/Technicien";

export const calculateTechnicienStats = (techniciens: Technicien[]) => {
  const total = techniciens.length;
  const actifs = techniciens.filter(t => t.actif).length;
  const inactifs = total - actifs;
  const interventionsTotal = techniciens.reduce((sum, t) => sum + (t.interventionsRealisees || 0), 0);
  const interventionsEnCours = techniciens.reduce((sum, t) => sum + (t.interventionsEnCours || 0), 0);
  const satisfactionMoyenne = techniciens.length > 0 ? techniciens.reduce((sum, t) => sum + (t.tauxSatisfaction || 0), 0) / techniciens.length : 0;
  return { total, actifs, inactifs, interventionsTotal, interventionsEnCours, satisfactionMoyenne };
};

export const filterTechniciens = (techniciens: Technicien[], searchTerm: string, filterStatus: 'all' | 'actif' | 'inactif', filterSpecialite: string) => {
  let data = techniciens;
  if (filterStatus !== "all") data = data.filter(t => filterStatus === "actif" ? t.actif : !t.actif);
  if (filterSpecialite !== "all") data = data.filter(t => t.specialite?.includes(filterSpecialite as any));
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    data = data.filter(t => t.nom.toLowerCase().includes(term) || t.prenom.toLowerCase().includes(term) || t.email.toLowerCase().includes(term) || t.specialite?.some(s => s.toLowerCase().includes(term)));
  }
  return data;
};

export const sortTechniciens = (techniciens: Technicien[], sortBy: 'nom' | 'interventions' | 'satisfaction' | 'specialite') => {
  const data = [...techniciens];
  switch (sortBy) {
    case "nom": return data.sort((a, b) => a.nom.localeCompare(b.nom));
    case "interventions": return data.sort((a, b) => (b.interventionsRealisees || 0) - (a.interventionsRealisees || 0));
    case "satisfaction": return data.sort((a, b) => (b.tauxSatisfaction || 0) - (a.tauxSatisfaction || 0));
    case "specialite": return data.sort((a, b) => (a.specialite?.length || 0) - (b.specialite?.length || 0));
    default: return data;
  }
};

export const getSatisfactionStars = (note: number) => '⭐'.repeat(Math.round(note));