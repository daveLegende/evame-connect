import { jsx as _jsx } from "react/jsx-runtime";
// src/presentation/pages/auth/helpers/loginHelpers.ts
import { useEffect } from 'react';
import { getDefaultRouteForRole } from '@/core/hooks/useRoleRedirect';
export const useSessionCheck = (isInitialized, init) => {
    useEffect(() => {
        if (!isInitialized)
            init();
    }, [isInitialized, init]);
};
export const useAuthRedirect = (user, navigate) => {
    useEffect(() => {
        if (user) {
            const defaultRoute = getDefaultRouteForRole(user.role);
            navigate(defaultRoute, { replace: true });
        }
    }, [user, navigate]);
};
export const useErrorToast = (error, setToast) => {
    useEffect(() => {
        if (error)
            setToast({ message: error, type: 'error' });
    }, [error, setToast]);
};
export const LoadingSpinner = () => (_jsx("div", { style: {
        minHeight: '100vh',
        background: '#e8e8e8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#999',
        fontSize: '0.85rem',
    }, children: "Chargement..." }));
