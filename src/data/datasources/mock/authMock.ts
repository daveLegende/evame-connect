import { User } from '@/domain/models/User';

export const MOCK_USERS: (User & { password: string })[] = [
  {
    id: '1',
    nom: 'MENSAH',
    prenom: 'Kofi',
    email: 'commercial@evame.tg',
    password: 'evame123',
    role: 'commercial',
    token: 'mock-token-commercial',
  },
  {
    id: '2',
    nom: 'AKAKPO',
    prenom: 'Ama',
    email: 'sav@evame.tg',
    password: 'evame123',
    role: 'sav',
    token: 'mock-token-sav',
  },
  {
    id: '3',
    nom: 'DOSSEH',
    prenom: 'Eric',
    email: 'manager@evame.tg',
    password: 'evame123',
    role: 'manager',
    token: 'mock-token-manager',
  },
  {
    id: '4',
    nom: 'EVAME',
    prenom: 'Direction',
    email: 'direction@evame.tg',
    password: 'evame123',
    role: 'direction',
    token: 'mock-token-direction',
  },
];
