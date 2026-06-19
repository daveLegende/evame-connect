// src/presentation/pages/commerciaux/helpers/commercialHelpers.ts
import { Commercial } from "@/domain/models/Commercial";

export const calculateCommercialStats = (commerciaux: Commercial[]) => {
  const total = commerciaux.length;
  const actifs = commerciaux.filter(c => c.actif).length;
  const inactifs = total - actifs;
  const totalVentes = commerciaux.reduce((sum, c) => sum + (c.performances?.ventes || 0), 0);
  const totalLeasing = commerciaux.reduce((sum, c) => sum + (c.performances?.leasing || 0), 0);
  const caTotal = commerciaux.reduce((sum, c) => sum + (c.performances?.total || 0), 0);
  return { total, actifs, inactifs, totalVentes, totalLeasing, caTotal };
};

export const filterCommercials = (commerciaux: Commercial[], searchTerm: string, filterStatus: 'all' | 'actif' | 'inactif') => {
  let data = commerciaux;
  
  if (filterStatus !== "all") {
    data = data.filter(c => filterStatus === "actif" ? c.actif : !c.actif);
  }
  
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    data = data.filter(c => 
      c.nom.toLowerCase().includes(term) ||
      c.prenom.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.matricule.toLowerCase().includes(term) ||
      c.secteur.toLowerCase().includes(term)
    );
  }
  
  return data;
};

export const sortCommercials = (commerciaux: Commercial[], sortBy: 'nom' | 'ventes' | 'ca' | 'performance') => {
  const data = [...commerciaux];
  switch (sortBy) {
    case "nom":
      return data.sort((a, b) => a.nom.localeCompare(b.nom));
    case "ventes":
      return data.sort((a, b) => (b.performances?.ventes || 0) - (a.performances?.ventes || 0));
    case "ca":
      return data.sort((a, b) => (b.performances?.total || 0) - (a.performances?.total || 0));
    case "performance":
      return data.sort((a, b) => 
        ((b.performances?.total || 0) / (b.objectif?.annuel || 1)) - 
        ((a.performances?.total || 0) / (a.objectif?.annuel || 1))
      );
    default:
      return data;
  }
};

export const getPerformanceColor = (commercial: Commercial) => {
  const ratio = (commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1);
  if (ratio >= 0.8) return "#2ECC71";
  if (ratio >= 0.5) return "#F39C12";
  return "#E74C3C";
};

export const getPerformanceLabel = (commercial: Commercial) => {
  const ratio = (commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1);
  if (ratio >= 0.9) return "Excellent";
  if (ratio >= 0.7) return "Bon";
  if (ratio >= 0.5) return "Moyen";
  return "À améliorer";
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
};