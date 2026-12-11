/**
 * Podatkovni modeli aplikacije. Ustrezajo načrtovanim tabelam v MySQL bazi
 * (users, games, teams, team_members, tournaments, registrations, matches).
 */

export type UserRole = 'user' | 'organizer' | 'admin';

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  country: string;
  bio: string;
  createdAt: string;
}

export type GameIcon =
  'crosshairs' | 'bullseye' | 'parachute' | 'dragon' | 'car' | 'football' | 'gamepad';

export interface Game {
  id: number;
  name: string;
  genre: string;
  description: string;
  icon: GameIcon;
  color: string;
}

export interface Team {
  id: number;
  name: string;
  tag: string;
  leaderId: number;
  /** Ustreza tabeli team_members. */
  memberIds: number[];
  createdAt: string;
}

export type TournamentStatus = 'open' | 'live' | 'finished';
export type TournamentFormat = 'single-elimination' | 'double-elimination';

export interface Tournament {
  id: number;
  name: string;
  description: string;
  rules: string[];
  gameId: number;
  organizerId: number;
  startDate: string;
  maxTeams: number;
  format: TournamentFormat;
  prizePool: string;
  status: TournamentStatus;
}

export interface Registration {
  id: number;
  teamId: number;
  tournamentId: number;
  registeredAt: string;
}

export interface Match {
  id: number;
  tournamentId: number;
  /** Krog, začne se z 1. */
  round: number;
  /** Položaj tekme znotraj kroga, začne se z 0. */
  slot: number;
  team1Id: number | null;
  team2Id: number | null;
  score1: number | null;
  score2: number | null;
  winnerId: number | null;
}

export interface TeamStanding {
  team: Team;
  played: number;
  wins: number;
  losses: number;
  points: number;
  winRate: number;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  user: 'Uporabnik',
  organizer: 'Organizator',
  admin: 'Administrator',
};

export const STATUS_LABELS: Record<TournamentStatus, string> = {
  open: 'Prijave odprte',
  live: 'V teku',
  finished: 'Zaključen',
};

export const FORMAT_LABELS: Record<TournamentFormat, string> = {
  'single-elimination': 'Enojni izločilni sistem',
  'double-elimination': 'Dvojni izločilni sistem',
};
