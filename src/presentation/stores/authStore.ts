// import { create } from 'zustand';
// import { User } from '@/domain/models/User';
// import { LoginUseCase } from '@/domain/usecases/auth/LoginUseCase';
// import { AuthRepositoryImpl } from '@/data/repositories/AuthRepositoryImpl';

// const authRepo = new AuthRepositoryImpl();
// const loginUseCase = new LoginUseCase(authRepo);

// interface AuthState {
//   user: User | null;
//   isLoading: boolean;
//   error: string | null;
//   login: (email: string, password: string) => Promise<void>;
//   logout: () => void;
//   init: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   user: null,
//   isLoading: false,
//   error: null,

//   init: () => {
//     const user = authRepo.getCurrentUser();
//     set({ user });
//   },

//   login: async (email, password) => {
//     set({ isLoading: true, error: null });
//     try {
//       const user = await loginUseCase.execute(email, password);
//       set({ user, isLoading: false });
//     } catch (e: any) {
//       set({ error: e.message, isLoading: false });
//     }
//   },

//   logout: () => {
//     authRepo.logout();
//     set({ user: null });
//   },
// }));


// src/presentation/stores/authStore.ts

import { create } from 'zustand';
import { User } from '@/domain/models/User';
import { LoginUseCase } from '@/domain/usecases/auth/LoginUseCase';
import { AuthRepositoryImpl } from '@/data/repositories/AuthRepositoryImpl';

const authRepo = new AuthRepositoryImpl();
const loginUseCase = new LoginUseCase(authRepo);

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean; // ✅ Ajouter cet état
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  init: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isInitialized: false,
  error: null,

  init: () => {
    const user = authRepo.getCurrentUser();
    set({ user, isInitialized: true });
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const user = await loginUseCase.execute(email, password);
      set({ user, isLoading: false, isInitialized: true });
    } catch (e: any) {
      set({ error: e.message, isLoading: false, isInitialized: true });
    }
  },

  logout: () => {
    authRepo.logout();
    set({ user: null, isInitialized: true });
  },
}));