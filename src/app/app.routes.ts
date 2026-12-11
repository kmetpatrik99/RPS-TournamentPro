import { Routes } from '@angular/router';

import { authGuard, guestGuard, roleGuard } from './core/guards/auth.guards';

const title = (page: string) => `${page} | TournamentPro`;

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'TournamentPro – eSports turnirji',
  },
  {
    path: 'tournaments',
    loadComponent: () => import('./pages/tournaments/tournaments').then((m) => m.Tournaments),
    title: title('Turnirji'),
  },
  {
    path: 'tournaments/new',
    canActivate: [roleGuard('organizer', 'admin')],
    loadComponent: () =>
      import('./pages/tournament-form/tournament-form').then((m) => m.TournamentForm),
    title: title('Nov turnir'),
  },
  {
    path: 'tournaments/:id',
    loadComponent: () =>
      import('./pages/tournament-details/tournament-details').then((m) => m.TournamentDetails),
    title: title('Turnir'),
  },
  {
    path: 'teams',
    loadComponent: () => import('./pages/teams/teams').then((m) => m.Teams),
    title: title('Ekipe'),
  },
  {
    path: 'teams/:id',
    loadComponent: () => import('./pages/team-details/team-details').then((m) => m.TeamDetails),
    title: title('Ekipa'),
  },
  {
    path: 'leaderboard',
    loadComponent: () => import('./pages/leaderboard/leaderboard').then((m) => m.Leaderboard),
    title: title('Lestvica'),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
    title: title('Moja plošča'),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
    title: title('Profil'),
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
    title: title('Prijava'),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
    title: title('Registracija'),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: title('O platformi'),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
    title: title('Kontakt'),
  },
  {
    path: 'admin',
    canActivate: [roleGuard('admin')],
    loadComponent: () => import('./admin/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./admin/admin-overview/admin-overview').then((m) => m.AdminOverview),
        title: title('Administracija'),
      },
      {
        path: 'users',
        loadComponent: () => import('./admin/manage-users/manage-users').then((m) => m.ManageUsers),
        title: title('Uporabniki'),
      },
      {
        path: 'games',
        loadComponent: () => import('./admin/manage-games/manage-games').then((m) => m.ManageGames),
        title: title('Igre'),
      },
      {
        path: 'tournaments',
        loadComponent: () =>
          import('./admin/manage-tournaments/manage-tournaments').then((m) => m.ManageTournaments),
        title: title('Upravljanje turnirjev'),
      },
    ],
  },
  {
    path: 'forbidden',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    data: { forbidden: true },
    title: title('Ni dostopa'),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: title('Stran ne obstaja'),
  },
];
