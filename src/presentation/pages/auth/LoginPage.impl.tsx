// src/presentation/pages/auth/LoginPage.tsx (version finale)
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/presentation/stores/authStore';
import { Toast } from '@/presentation/components/ui/Toast/Toast';
import { useSessionCheck, useAuthRedirect, useErrorToast, LoadingSpinner } from '@/core/helpers/LoginHelpers';
import { LoginForm } from '@/presentation/components/login/LoginForm';
import { LoginLayout } from '@/presentation/components/login/LoginLayout';


export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'error' } | null>(null);
  const { login, isLoading, error, user, init, isInitialized } = useAuthStore();
  const navigate = useNavigate();

  // Hooks personnalisés
  useSessionCheck(isInitialized, init);
  useAuthRedirect(user, navigate);
  useErrorToast(error, setToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  if (!isInitialized) return <LoadingSpinner />;

  return (
    <LoginLayout>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          duration={3000}
          onClose={() => setToast(null)}
        />
      )}
      
      <LoginForm
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        rememberMe={rememberMe}
        setRememberMe={setRememberMe}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
    </LoginLayout>
  );
};

export default LoginPage;