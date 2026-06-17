import { User } from '../models/User';

export interface IAuthRepository {
  login(email: string, password: string): Promise<User>;
  logout(): void;
  getCurrentUser(): User | null;
}
