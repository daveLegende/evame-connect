// src/App.tsx

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/presentation/stores/authStore';
import { ProtectedRoute } from '@/presentation/components/shared/ProtectedRoute';
import { AppLayout } from '@/presentation/components/layout/AppLayout';
import { LoginPage } from '@/presentation/pages/auth/LoginPage';
import * as Pages from '@/presentation/pages';
import { ROUTES } from '@/core/constants/routes';
import { Role } from '@/core/constants/roles';
import { getDefaultRouteForRole } from '@/core/hooks/useRoleRedirect';

export default function App() {
  const { init, user, isInitialized } = useAuthStore();

  useEffect(() => {
    if (!isInitialized) init();
  }, [isInitialized, init]);

  if (!isInitialized) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', height: '100vh',
        fontFamily: 'var(--font, sans-serif)',
      }}>
        <div>Chargement...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />

        {/* Toutes les routes protégées sous un seul AppLayout */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>

          {/* ── Pilotage (Manager & Direction uniquement) ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.DIRECTION]} />}>
            <Route path={ROUTES.DASHBOARD}     element={<Pages.DashboardPage />} />
            <Route path={ROUTES.STATISTIQUES}  element={<Pages.StatistiquesPage />} />
            <Route path={ROUTES.REPORTING}     element={<Pages.ReportingPage />} />
          </Route>

          {/* ── Accessibles à tous les rôles ── */}
          <Route path={ROUTES.PROFILE}       element={<Pages.ProfilePage />} />
          <Route path={ROUTES.SETTINGS}      element={<Pages.SettingsPage />} />

          {/* ── Clients ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL, Role.DIRECTION]} />}>
            <Route path={ROUTES.CLIENTS}       element={<Pages.ClientsPage />} />
            <Route path={ROUTES.CLIENT_DETAIL} element={<Pages.ClientDetailPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL]} />}>
            <Route path={ROUTES.CLIENT_CREATE} element={<Pages.ClientCreatePage />} />
          </Route>

          {/* ── Motos ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL, Role.SAV, Role.DIRECTION]} />}>
            <Route path={ROUTES.MOTOS}       element={<Pages.MotosPage />} />
            <Route path={ROUTES.MOTO_DETAIL} element={<Pages.MotoDetailPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER]} />}>
            <Route path={ROUTES.MOTO_CREATE} element={<Pages.MotoCreatePage />} />
          </Route>

          {/* ── Ventes ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL, Role.DIRECTION]} />}>
            <Route path={ROUTES.VENTES}       element={<Pages.VentesPage />} />
            <Route path={ROUTES.VENTE_DETAIL} element={<Pages.VenteDetailPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL]} />}>
            <Route path={ROUTES.VENTE_CREATE} element={<Pages.VenteCreatePage />} />
          </Route>

          {/* ── Leasing ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL, Role.DIRECTION]} />}>
            <Route path={ROUTES.LEASING}        element={<Pages.LeasingPage />} />
            <Route path={ROUTES.LEASING_DETAIL} element={<Pages.LeasingDetailPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.COMMERCIAL]} />}>
            <Route path={ROUTES.LEASING_CREATE} element={<Pages.LeasingCreatePage />} />
          </Route>

          {/* ── SAV ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.SAV, Role.DIRECTION]} />}>
            <Route path={ROUTES.SAV}              element={<Pages.InterventionsPage />} />
            <Route path={ROUTES.SAV_INTERVENTION} element={<Pages.InterventionDetailPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.SAV]} />}>
            <Route path={ROUTES.SAV_CREATE} element={<Pages.InterventionCreatePage />} />
          </Route>

          {/* ── TECHNICIEN ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.DIRECTION]} />}>
            <Route path={ROUTES.TECHNICIENS} element={<Pages.TechnicienPage />} />
          </Route>

          {/* ── COMMERCIAUX ── */}
          <Route element={<ProtectedRoute allowedRoles={[Role.MANAGER, Role.DIRECTION]} />}>
            <Route path={ROUTES.COMMERCIAUX} element={<Pages.CommerciauxPage />} />
          </Route>
        </Route>

        {/* Route racine qui redirige intelligemment */}
        <Route 
          path="/" 
          element={
            <Navigate 
              to={user ? getDefaultRouteForRole(user.role as Role) : ROUTES.LOGIN} 
              replace 
            />
          } 
        />

        {/* 404 & fallback */}
        <Route path={ROUTES.NOT_FOUND} element={<Pages.NotFoundPage />} />
        <Route path="*" element={<Pages.NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}