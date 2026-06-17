# EVAME CONNECT

Plateforme Web & Mobile de gestion commerciale, SAV et leasing moto.

## Prérequis
- Node.js 18+
- npm 9+

## Installation

```bash
npm install
npm run dev
```

## Comptes de test

| Rôle       | Email                   | Mot de passe |
|------------|-------------------------|--------------|
| Commercial | commercial@evame.tg     | evame123     |
| SAV        | sav@evame.tg            | evame123     |
| Manager    | manager@evame.tg        | evame123     |
| Direction  | direction@evame.tg      | evame123     |

## Architecture

Clean Architecture (4 couches) + Zustand pour la gestion d'état.

```
src/
├── core/          → constantes, utilitaires, axios, thème
├── domain/        → modèles, interfaces repositories, usecases
├── data/          → implémentations repositories, mock data
└── presentation/  → pages, composants, stores Zustand
```
