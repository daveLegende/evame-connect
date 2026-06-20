// src/core/constants/routes.ts

export const ROUTES = {
  // Auth
  LOGIN: '/login',
  
  // Dashboard
  DASHBOARD: '/dashboard',
  
  // Statistiques & Reporting
  STATISTIQUES: '/statistiques',
  REPORTING: '/reporting',
  
  // Commercial
  CLIENTS: '/clients',
  CLIENT_DETAIL: '/clients/:id',
  CLIENT_CREATE: '/clients/create',
  CLIENT_EDIT: '/clients/:id/modifier',
  
  MOTOS: '/motos',
  MOTO_DETAIL: '/motos/:id',
  MOTO_CREATE: '/motos/nouveau',
  MOTO_EDIT: '/motos/:id/modifier',
  
  VENTES: '/ventes',
  VENTE_DETAIL: '/ventes/:id',
  VENTE_CREATE: '/ventes/nouvelle',
  VENTE_EDIT: '/ventes/:id/modifier',
  
  // Leasing
  LEASING: '/leasing',
  LEASING_DETAIL: '/leasing/:id',
  LEASING_CREATE: '/leasing/nouveau',
  LEASING_EDIT: '/leasing/:id/modifier',
  
  // SAV
  SAV: '/sav',
  SAV_INTERVENTION: '/sav/:id',
  SAV_CREATE: '/sav/nouvelle',
  SAV_EDIT: '/sav/:id/modifier',

  // COMMERCIAUX
  COMMERCIAUX: '/commerciaux',

  // TECHNICIENS
  TECHNICIENS: '/techniciens',
  
  // Profile
  PROFILE: '/profile',
  
  // Settings
  SETTINGS: '/settings',
  
  // 404
  NOT_FOUND: '/404',
} as const;