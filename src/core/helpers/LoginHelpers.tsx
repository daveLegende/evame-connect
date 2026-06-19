// src/presentation/pages/auth/helpers/loginHelpers.ts
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Role } from '@/core/constants/roles';
import { getDefaultRouteForRole } from '@/core/hooks/useRoleRedirect';

export const useSessionCheck = (isInitialized: boolean, init: () => void) => {
  useEffect(() => {
    if (!isInitialized) init();
  }, [isInitialized, init]);
};

export const useAuthRedirect = (user: any, navigate: ReturnType<typeof useNavigate>) => {
  useEffect(() => {
    if (user) {
      const defaultRoute = getDefaultRouteForRole(user.role as Role);
      navigate(defaultRoute, { replace: true });
    }
  }, [user, navigate]);
};

export const useErrorToast = (error: string | null, setToast: (toast: { message: string; type: 'error' } | null) => void) => {
  useEffect(() => {
    if (error) setToast({ message: error, type: 'error' });
  }, [error, setToast]);
};

export const LoadingSpinner = () => (
  <div style={{
    minHeight: '100vh',
    background: '#e8e8e8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter, system-ui, sans-serif',
    color: '#999',
    fontSize: '0.85rem',
  }}>
    Chargement...
  </div>
);