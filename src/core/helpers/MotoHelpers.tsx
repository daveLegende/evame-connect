// src/presentation/pages/motos/helpers/motoHelpers.ts
import { Moto } from "@/domain/models/Moto";

export const calculateMotoStats = (motos: Moto[]) => {
  const total = motos.length;
  const disponibles = motos.filter((m) => m.disponible && m.stock > 0).length;
  const stockTotal = motos.reduce((sum, m) => sum + m.stock, 0);
  const stockFaible = motos.filter((m) => m.stock > 0 && m.stock <= 3).length;
  const categories = new Set(motos.map((m) => m.categorie)).size;
  return { total, disponibles, stockTotal, stockFaible, categories };
};

export const filterMotos = (motos: Moto[], searchQuery: string, filters: any) => {
  let result = motos;

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter((m) =>
      m.modele.toLowerCase().includes(q) ||
      m.marque.toLowerCase().includes(q) ||
      m.categorie?.toLowerCase().includes(q)
    );
  }

  if (filters.category) {
    result = result.filter((m) => m.categorie === filters.category);
  }
  if (filters.disponible !== '') {
    const isAvailable = filters.disponible === 'true';
    result = result.filter((m) => m.disponible === isAvailable && m.stock > 0);
  }
  if (filters.prixMin) {
    result = result.filter((m) => m.prix >= Number(filters.prixMin));
  }
  if (filters.prixMax) {
    result = result.filter((m) => m.prix <= Number(filters.prixMax));
  }
  if (filters.marque) {
    result = result.filter((m) =>
      m.marque.toLowerCase().includes(filters.marque.toLowerCase())
    );
  }

  return result;
};

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XOF",
    maximumFractionDigits: 0,
  }).format(price);
};