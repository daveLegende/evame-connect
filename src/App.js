import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
        if (!isInitialized)
            init();
    }, [isInitialized, init]);
    if (!isInitialized) {
        return (_jsx("div", { style: {
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', height: '100vh',
                fontFamily: 'var(--font, sans-serif)',
            }, children: _jsx("div", { children: "Chargement..." }) }));
    }
    return (_jsx(BrowserRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: ROUTES.LOGIN, element: _jsx(LoginPage, {}) }), _jsxs(Route, { element: _jsx(ProtectedRoute, { children: _jsx(AppLayout, {}) }), children: [_jsxs(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.DIRECTION] }), children: [_jsx(Route, { path: ROUTES.DASHBOARD, element: _jsx(Pages.DashboardPage, {}) }), _jsx(Route, { path: ROUTES.STATISTIQUES, element: _jsx(Pages.StatistiquesPage, {}) }), _jsx(Route, { path: ROUTES.REPORTING, element: _jsx(Pages.ReportingPage, {}) })] }), _jsx(Route, { path: ROUTES.PROFILE, element: _jsx(Pages.ProfilePage, {}) }), _jsx(Route, { path: ROUTES.SETTINGS, element: _jsx(Pages.SettingsPage, {}) }), _jsxs(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL, Role.DIRECTION] }), children: [_jsx(Route, { path: ROUTES.CLIENTS, element: _jsx(Pages.ClientsPage, {}) }), _jsx(Route, { path: ROUTES.CLIENT_DETAIL, element: _jsx(Pages.ClientDetailPage, {}) })] }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL] }), children: _jsx(Route, { path: ROUTES.CLIENT_CREATE, element: _jsx(Pages.ClientCreatePage, {}) }) }), _jsxs(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL, Role.SAV, Role.DIRECTION] }), children: [_jsx(Route, { path: ROUTES.MOTOS, element: _jsx(Pages.MotosPage, {}) }), _jsx(Route, { path: ROUTES.MOTO_DETAIL, element: _jsx(Pages.MotoDetailPage, {}) })] }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER] }), children: _jsx(Route, { path: ROUTES.MOTO_CREATE, element: _jsx(Pages.MotoCreatePage, {}) }) }), _jsxs(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL, Role.DIRECTION] }), children: [_jsx(Route, { path: ROUTES.VENTES, element: _jsx(Pages.VentesPage, {}) }), _jsx(Route, { path: ROUTES.VENTE_DETAIL, element: _jsx(Pages.VenteDetailPage, {}) })] }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL] }), children: _jsx(Route, { path: ROUTES.VENTE_CREATE, element: _jsx(Pages.VenteCreatePage, {}) }) }), _jsxs(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL, Role.DIRECTION] }), children: [_jsx(Route, { path: ROUTES.LEASING, element: _jsx(Pages.LeasingPage, {}) }), _jsx(Route, { path: ROUTES.LEASING_DETAIL, element: _jsx(Pages.LeasingDetailPage, {}) })] }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.COMMERCIAL] }), children: _jsx(Route, { path: ROUTES.LEASING_CREATE, element: _jsx(Pages.LeasingCreatePage, {}) }) }), _jsxs(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.SAV, Role.DIRECTION] }), children: [_jsx(Route, { path: ROUTES.SAV, element: _jsx(Pages.InterventionsPage, {}) }), _jsx(Route, { path: ROUTES.SAV_INTERVENTION, element: _jsx(Pages.InterventionDetailPage, {}) })] }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.SAV] }), children: _jsx(Route, { path: ROUTES.SAV_CREATE, element: _jsx(Pages.InterventionCreatePage, {}) }) }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.DIRECTION] }), children: _jsx(Route, { path: ROUTES.TECHNICIENS, element: _jsx(Pages.TechnicienPage, {}) }) }), _jsx(Route, { element: _jsx(ProtectedRoute, { allowedRoles: [Role.MANAGER, Role.DIRECTION] }), children: _jsx(Route, { path: ROUTES.COMMERCIAUX, element: _jsx(Pages.CommerciauxPage, {}) }) })] }), _jsx(Route, { path: "/", element: _jsx(Navigate, { to: user ? getDefaultRouteForRole(user.role) : ROUTES.LOGIN, replace: true }) }), _jsx(Route, { path: ROUTES.NOT_FOUND, element: _jsx(Pages.NotFoundPage, {}) }), _jsx(Route, { path: "*", element: _jsx(Pages.NotFoundPage, {}) })] }) }));
}
