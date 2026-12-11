import { Injectable, signal } from '@angular/core';

import { TEAMS } from '../data/mock-data';
import { Team } from '../models/models';
import { loadState, nextId, saveState } from '../utils/storage';

@Injectable({ providedIn: 'root' })
export class TeamService {
  private readonly state = signal<Team[]>(loadState('teams', TEAMS));
  readonly teams = this.state.asReadonly();

  byId(id: number | null | undefined): Team | undefined {
    return this.state().find((team) => team.id === id);
  }

  teamsOf(userId: number): Team[] {
    return this.state().filter((team) => team.memberIds.includes(userId));
  }

  ledBy(userId: number): Team[] {
    return this.state().filter((team) => team.leaderId === userId);
  }

  isNameTaken(name: string): boolean {
    const normalized = name.trim().toLowerCase();
    return this.state().some((team) => team.name.toLowerCase() === normalized);
  }

  create(name: string, tag: string, leaderId: number): Team {
    const team: Team = {
      id: nextId(this.state()),
      name: name.trim(),
      tag: tag.trim().toUpperCase(),
      leaderId,
      memberIds: [leaderId],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this.update([...this.state(), team]);
    return team;
  }

  join(teamId: number, userId: number): void {
    this.patch(teamId, (team) =>
      team.memberIds.includes(userId) ? team : { ...team, memberIds: [...team.memberIds, userId] },
    );
  }

  removeMember(teamId: number, userId: number): void {
    this.patch(teamId, (team) => ({
      ...team,
      memberIds: team.memberIds.filter((id) => id !== userId),
    }));
  }

  remove(teamId: number): void {
    this.update(this.state().filter((team) => team.id !== teamId));
  }

  private patch(teamId: number, fn: (team: Team) => Team): void {
    this.update(this.state().map((team) => (team.id === teamId ? fn(team) : team)));
  }

  private update(teams: Team[]): void {
    this.state.set(teams);
    saveState('teams', teams);
  }
}
