import { Injectable, signal } from '@angular/core';

import { GAMES } from '../data/mock-data';
import { Game } from '../models/models';
import { loadState, nextId, saveState } from '../utils/storage';

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly state = signal<Game[]>(loadState('games', GAMES));
  readonly games = this.state.asReadonly();

  byId(id: number | null | undefined): Game | undefined {
    return this.state().find((game) => game.id === id);
  }

  add(data: Omit<Game, 'id'>): Game {
    const game: Game = { ...data, id: nextId(this.state()) };
    this.update([...this.state(), game]);
    return game;
  }

  remove(id: number): void {
    this.update(this.state().filter((game) => game.id !== id));
  }

  private update(games: Game[]): void {
    this.state.set(games);
    saveState('games', games);
  }
}
