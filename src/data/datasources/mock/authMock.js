import { Role } from '@/core/constants/roles';
export const MOCK_USERS = [
    {
        id: '1',
        nom: 'MENSAH',
        prenom: 'Kofi',
        email: 'commercial@evame.tg',
        password: 'evame123',
        role: Role.COMMERCIAL,
        token: 'mock-token-commercial',
    },
    {
        id: '2',
        nom: 'AKAKPO',
        prenom: 'Ama',
        email: 'sav@evame.tg',
        password: 'evame123',
        role: Role.SAV,
        token: 'mock-token-sav',
    },
    {
        id: '3',
        nom: 'DOSSEH',
        prenom: 'Eric',
        email: 'manager@evame.tg',
        password: 'evame123',
        role: Role.MANAGER,
        token: 'mock-token-manager',
    },
    {
        id: '4',
        nom: 'EVAME',
        prenom: "Haojue",
        email: 'direction@evame.tg',
        password: 'evame123',
        role: Role.DIRECTION,
        token: 'mock-token-direction',
    },
];
