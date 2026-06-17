import { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import { User } from '@/domain/models/User';
import { MOCK_USERS } from '../datasources/mock/authMock';

export class AuthRepositoryImpl implements IAuthRepository {
  async login(email: string, password: string): Promise<User> {
    await new Promise((r) => setTimeout(r, 800)); // simulate latency
    const user = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Email ou mot de passe incorrect');
    const { password: _, ...safeUser } = user;
    localStorage.setItem('token', safeUser.token ?? '');
    localStorage.setItem('user', JSON.stringify(safeUser));
    return safeUser;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getCurrentUser(): User | null {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }
}
