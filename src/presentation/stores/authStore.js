// src/presentation/stores/authStore.ts
import { create } from 'zustand';
import { container } from '@/infrastructure/di/container';
export const createAuthStore = (loginUseCase = container.loginUseCase, logoutUseCase = container.logoutUseCase, getCurrentUserUseCase = container.getCurrentUserUseCase) => create((set) => ({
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
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de connexion', isLoading: false, isInitialized: true });
        }
    },
    logout: () => {
        logoutUseCase.execute();
        set({ user: null, isInitialized: true });
    },
}));
export const useAuthStore = createAuthStore();
