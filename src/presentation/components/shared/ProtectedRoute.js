import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
// src/presentation/components/shared/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/presentation/stores/authStore';
import { ROUTES } from '@/core/constants/routes';
import { getDefaultRouteForRole } from '@/core/hooks/useRoleRedirect';
export const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user } = useAuthStore();
    if (!user) {
        return _jsx(Navigate, { to: ROUTES.LOGIN, replace: true });
    }
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Rôle non autorisé → rediriger vers la page par défaut du rôle
        const defaultRoute = getDefaultRouteForRole(user.role);
        return _jsx(Navigate, { to: defaultRoute, replace: true });
    }
    return children ? _jsx(_Fragment, { children: children }) : _jsx(Outlet, {});
};
