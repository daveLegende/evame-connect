// src/presentation/stores/authStore.ts
import { create } from 'zustand';
import { User } from '@/domain/models/User';
import { LoginUseCase } from '@/domain/usecases/auth/LoginUseCase';
import { LogoutUseCase } from '@/domain/usecases/auth/LogoutUseCase';
import { GetCurrentUserUseCase } from '@/domain/usecases/auth/GetCurrentUserUseCase';
import { container } from '@/infrastructure/di/container';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  init: () => void;
}

export const createAuthStore = (
  loginUseCase: LoginUseCase = container.loginUseCase,
  logoutUseCase: LogoutUseCase = container.logoutUseCase,
  getCurrentUserUseCase: GetCurrentUserUseCase = container.getCurrentUserUseCase
) =>
  create<AuthState>((set) => ({
    user: null,
    isLoading: false,
    isInitialized: false,
    error: null,

    init: () => {
      const user = getCurrentUserUseCase.execute();
      set({ user, isInitialized: true });
    },

    login: async (email, password) => {
      set({ isLoading: true, error: null });
      try {
        const user = await loginUseCase.execute(email, password);
        set({ user, isLoading: false, isInitialized: true });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de connexion', isLoading: false, isInitialized: true });
      }
    },

    logout: () => {
      logoutUseCase.execute();
      set({ user: null, isInitialized: true });
    },
  }));

export const useAuthStore = createAuthStore();