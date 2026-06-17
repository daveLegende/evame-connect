// src/presentation/components/shared/ProtectedRoute.tsx

import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/presentation/stores/authStore';
import { ROUTES } from '@/core/constants/routes';
import { Role } from '@/core/constants/roles';
import { getDefaultRouteForRole } from '@/core/hooks/useRoleRedirect';

interface Props {
  children?: React.ReactNode;
  allowedRoles?: Role[];
}

export const ProtectedRoute = ({ children, allowedRoles }: Props) => {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role as Role)) {
    // Rôle non autorisé → rediriger vers la page par défaut du rôle
    const defaultRoute = getDefaultRouteForRole(user.role as Role);
    return <Navigate to={defaultRoute} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};