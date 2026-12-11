import { computed, inject, Injectable, signal } from '@angular/core';

import { MATCHES, REGISTRATIONS, TOURNAMENTS } from '../data/mock-data';
import {
  Match,
  Registration,
  Team,
  TeamStanding,
  Tournament,
  TournamentStatus,
} from '../models/models';
import { createBracket, reportResult } from '../utils/bracket';
import { loadState, nextId, saveState } from '../utils/storage';
import { TeamService } from './team.service';

export type NewTournament = Omit<Tournament, 'id' | 'status'>;

@Injectable({ providedIn: 'root' })
export class TournamentService {
  private readonly teamService = inject(TeamService);

  private readonly tournamentState = signal<Tournament[]>(loadState('tournaments', TOURNAMENTS));
  private readonly registrationState = signal<Registration[]>(
    loadState('registrations', REGISTRATIONS),
  );
  private readonly matchState = signal<Match[]>(loadState('matches', MATCHES));

  readonly tournaments = this.tournamentState.asReadonly();
  readonly registrations = this.registrationState.asReadonly();
  readonly matches = this.matchState.asReadonly();

  /** Turnirji, urejeni od najbližjega začetka naprej. */
  readonly upcoming = computed(() =>
    this.tournaments()
      .filter((t) => t.status === 'open')
      .sort((a, b) => a.startDate.localeCompare(b.startDate)),
  );

  readonly standings = computed(() => this.computeStandings(this.matches()));

  byId(id: number): Tournament | undefined {
    return this.tournaments().find((t) => t.id === id);
  }

  teamIdsOf(tournamentId: number): number[] {
    return this.registrations()
      .filter((r) => r.tournamentId === tournamentId)
      .map((r) => r.teamId);
  }

  teamsOf(tournamentId: number): Team[] {
    return this.teamIdsOf(tournamentId)
      .map((id) => this.teamService.byId(id))
      .filter((team): team is Team => team !== undefined);
  }

  matchesOf(tournamentId: number): Match[] {
    return this.matches().filter((m) => m.tournamentId === tournamentId);
  }

  tournamentsOfTeam(teamId: number): Tournament[] {
    const ids = new Set(
      this.registrations()
        .filter((r) => r.teamId === teamId)
        .map((r) => r.tournamentId),
    );
    return this.tournaments().filter((t) => ids.has(t.id));
  }

  /** Tekme, ki čakajo na rezultat in v katerih nastopa ena izmed podanih ekip. */
  pendingMatchesOf(teamIds: number[]): Match[] {
    return this.matches().filter(
      (m) =>
        m.winnerId === null &&
        m.team1Id !== null &&
        m.team2Id !== null &&
        (teamIds.includes(m.team1Id) || teamIds.includes(m.team2Id)),
    );
  }

  standingsForGame(gameId: number | null): TeamStanding[] {
    if (gameId === null) {
      return this.standings();
    }
    const tournamentIds = new Set(
      this.tournaments()
        .filter((t) => t.gameId === gameId)
        .map((t) => t.id),
    );
    return this.computeStandings(this.matches().filter((m) => tournamentIds.has(m.tournamentId)));
  }

  register(tournamentId: number, teamId: number): string | null {
    const tournament = this.byId(tournamentId);
    const teamIds = this.teamIdsOf(tournamentId);
    if (!tournament || tournament.status !== 'open') return 'Prijave na ta turnir so zaprte.';
    if (teamIds.includes(teamId)) return 'Ekipa je že prijavljena.';
    if (teamIds.length >= tournament.maxTeams) return 'Turnir je že poln.';

    const registration: Registration = {
      id: nextId(this.registrations()),
      teamId,
      tournamentId,
      registeredAt: new Date().toISOString(),
    };
    this.setRegistrations([...this.registrations(), registration]);
    return null;
  }

  unregister(tournamentId: number, teamId: number): void {
    this.setRegistrations(
      this.registrations().filter((r) => !(r.tournamentId === tournamentId && r.teamId === teamId)),
    );
  }

  create(data: NewTournament): Tournament {
    const tournament: Tournament = { ...data, id: nextId(this.tournaments()), status: 'open' };
    this.setTournaments([...this.tournaments(), tournament]);
    return tournament;
  }

  setStatus(id: number, status: TournamentStatus): void {
    this.setTournaments(this.tournaments().map((t) => (t.id === id ? { ...t, status } : t)));
  }

  remove(id: number): void {
    this.setTournaments(this.tournaments().filter((t) => t.id !== id));
    this.setRegistrations(this.registrations().filter((r) => r.tournamentId !== id));
    this.setMatches(this.matches().filter((m) => m.tournamentId !== id));
  }

  /** Ustvari turnirski žreb iz prijavljenih ekip in turnir prestavi v stanje »V teku«. */
  generateBracket(id: number): string | null {
    const teamIds = this.teamIdsOf(id);
    if (teamIds.length < 2) {
      return 'Za žreb sta potrebni vsaj dve prijavljeni ekipi.';
    }
    const shuffled = [...teamIds].sort(() => Math.random() - 0.5);
    const others = this.matches().filter((m) => m.tournamentId !== id);
    this.setMatches([...others, ...createBracket(id, shuffled, nextId(this.matches()))]);
    this.setStatus(id, 'live');
    return null;
  }

  reportResult(matchId: number, score1: number, score2: number): void {
    const updated = reportResult(this.matches(), matchId, score1, score2);
    this.setMatches(updated);

    const match = updated.find((m) => m.id === matchId);
    if (match) {
      const rounds = Math.max(...this.matchesOf(match.tournamentId).map((m) => m.round));
      if (match.round === rounds && match.winnerId !== null) {
        this.setStatus(match.tournamentId, 'finished');
      }
    }
  }

  private computeStandings(matches: Match[]): TeamStanding[] {
    const played = matches.filter(
      (m) => m.winnerId !== null && m.team1Id !== null && m.team2Id !== null,
    );

    return this.teamService
      .teams()
      .map((team) => {
        const games = played.filter((m) => m.team1Id === team.id || m.team2Id === team.id);
        const wins = games.filter((m) => m.winnerId === team.id).length;
        return {
          team,
          played: games.length,
          wins,
          losses: games.length - wins,
          points: wins * 3,
          winRate: games.length ? Math.round((wins / games.length) * 100) : 0,
        };
      })
      .filter((standing) => standing.played > 0)
      .sort(
        (a, b) =>
          b.points - a.points || b.winRate - a.winRate || a.team.name.localeCompare(b.team.name),
      );
  }

  private setTournaments(value: Tournament[]): void {
    this.tournamentState.set(value);
    saveState('tournaments', value);
  }

  private setRegistrations(value: Registration[]): void {
    this.registrationState.set(value);
    saveState('registrations', value);
  }

  private setMatches(value: Match[]): void {
    this.matchState.set(value);
    saveState('matches', value);
  }
}
