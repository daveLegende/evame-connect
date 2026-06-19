// src/presentation/pages/clients/helpers/clientHelpers.ts
import { Client } from "@/domain/models/Client";

export const calculateClientStats = (clients: Client[]) => {
  const total = clients.length;
  const actifs = clients.filter(c => c.statut !== 'inactif').length;
  const entreprises = clients.filter(c => c.typeClient === 'entreprise').length;
  return { total, actifs, entreprises, inactifs: total - actifs };
};

export const filterClients = (clients: Client[], searchQuery: string, filters: any) => {
  let result = clients;
  
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(c => 
      c.nom.toLowerCase().includes(q) ||
      c.prenom.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.telephone.includes(q)
    );
  }
  
  if (filters.type) result = result.filter(c => c.typeClient === filters.type);
  if (filters.status) result = result.filter(c => c.statut === filters.status);
  if (filters.ville) result = result.filter(c => c.ville.toLowerCase().includes(filters.ville.toLowerCase()));
  
  return result;
};