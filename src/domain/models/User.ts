import { Role } from '@/core/constants/roles';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: Role;
  token?: string;
}
