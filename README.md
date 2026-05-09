# Keezy — Frontend Angular

Interface Angular 17 standalone pour le backend Spring Boot Keezy.

## Prérequis

- Node.js 18+
- Angular CLI 17 (`npm install -g @angular/cli`)

## Installation

```bash
npm install
```

## Lancement

```bash
ng serve
```

Ouvrir `http://localhost:4200`

## Configuration

Le backend est attendu sur `http://localhost:8080`.
Pour changer l'URL de base, modifier `src/app/services/auth.service.ts` :

```typescript
private readonly base = 'http://localhost:8080/api/v1';
```

## Pages

| Route         | Description                  |
|---------------|------------------------------|
| `/login`      | Connexion utilisateur        |
| `/register`   | Inscription utilisateur      |
| `/dashboard`  | Tableau de bord (après auth) |

## Structure

```
src/app/
├── app.component.ts       # Shell (router-outlet)
├── app.config.ts          # Providers Angular
├── app.routes.ts          # Routes lazy-loaded
├── services/
│   └── auth.service.ts    # Appels API + session localStorage
└── pages/
    ├── login/
    ├── register/
    └── dashboard/
```
