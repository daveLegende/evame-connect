// src/core/hooks/useRoleRedirect.ts
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Role } from '@/core/constants/roles';
import { ROUTES } from '@/core/constants/routes';
// Définir la page d'accueil par défaut pour chaque rôle
export const getDefaultRouteForRole = (role) => {
    switch (role) {
        case Role.MANAGER:
        case Role.DIRECTION:
            return ROUTES.DASHBOARD;
        case Role.COMMERCIAL:
            return ROUTES.CLIENTS; // ou ROUTES.VENTES selon votre préférence
        case Role.SAV:
            return ROUTES.SAV;
        default:
            return ROUTES.DASHBOARD;
    }
};
export const useRoleRedirect = (userRole) => {
    const navigate = useNavigate();
    useEffect(() => {
        if (userRole) {
            const defaultRoute = getDefaultRouteForRole(userRole);
            navigate(defaultRoute, { replace: true });
        }
    }, [userRole, navigate]);
};
