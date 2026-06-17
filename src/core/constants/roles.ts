// src/core/constants/roles.ts

export enum Role {
  MANAGER = 'manager',
  COMMERCIAL = 'commercial',
  SAV = 'sav',
  DIRECTION = 'direction',
}

export const ROLE_LABELS: Record<Role, string> = {
  [Role.MANAGER]: 'Manager',
  [Role.COMMERCIAL]: 'Commercial',
  [Role.SAV]: 'SAV',
  [Role.DIRECTION]: 'Direction',
};

export const ROLE_ICONS: Record<Role, string> = {
  [Role.MANAGER]: '👔',
  [Role.COMMERCIAL]: '💼',
  [Role.SAV]: '🔧',
  [Role.DIRECTION]: '🏢',
};