import { Injectable, signal } from '@angular/core';

import { USERS } from '../data/mock-data';
import { User, UserRole } from '../models/models';
import { loadState, nextId, saveState } from '../utils/storage';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly state = signal<User[]>(loadState('users', USERS));
  readonly users = this.state.asReadonly();

  byId(id: number | null | undefined): User | undefined {
    return this.state().find((user) => user.id === id);
  }

  byEmail(email: string): User | undefined {
    const normalized = email.trim().toLowerCase();
    return this.state().find((user) => user.email.toLowerCase() === normalized);
  }

  isUsernameTaken(username: string, exceptId?: number): boolean {
    const normalized = username.trim().toLowerCase();
    return this.state().some(
      (user) => user.id !== exceptId && user.username.toLowerCase() === normalized,
    );
  }

  create(data: Pick<User, 'username' | 'email'>): User {
    const user: User = {
      id: nextId(this.state()),
      username: data.username.trim(),
      email: data.email.trim().toLowerCase(),
      role: 'user',
      country: 'Slovenija',
      bio: '',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this.update((users) => [...users, user]);
    return user;
  }

  updateProfile(id: number, changes: Partial<Pick<User, 'username' | 'country' | 'bio'>>): void {
    this.update((users) => users.map((user) => (user.id === id ? { ...user, ...changes } : user)));
  }

  setRole(id: number, role: UserRole): void {
    this.update((users) => users.map((user) => (user.id === id ? { ...user, role } : user)));
  }

  remove(id: number): void {
    this.update((users) => users.filter((user) => user.id !== id));
  }

  private update(fn: (users: User[]) => User[]): void {
    this.state.update(fn);
    saveState('users', this.state());
  }
}
