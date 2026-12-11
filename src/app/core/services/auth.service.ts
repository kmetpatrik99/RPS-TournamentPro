import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

import { UserRole } from '../models/models';
import { loadState, saveState } from '../utils/storage';
import { UserService } from './user.service';

/**
 * Simulirana avtentikacija. Gesla se ne preverjajo na strežniku – v nadaljnjem
 * razvoju bo prijava potekala prek API-ja z JWT žetonom.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly users = inject(UserService);
  private readonly router = inject(Router);
  private readonly userId = signal<number | null>(loadState('session', null));

  readonly currentUser = computed(() => this.users.byId(this.userId()) ?? null);
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly role = computed(() => this.currentUser()?.role ?? null);
  readonly canOrganize = computed(() => this.hasRole('organizer', 'admin'));
  readonly isAdmin = computed(() => this.hasRole('admin'));

  hasRole(...roles: UserRole[]): boolean {
    const role = this.role();
    return role !== null && roles.includes(role);
  }

  login(email: string, password: string): string | null {
    const user = this.users.byEmail(email);
    if (!user || password.length < 6) {
      return 'Napačen e-poštni naslov ali geslo.';
    }
    this.setSession(user.id);
    return null;
  }

  register(username: string, email: string): string | null {
    if (this.users.byEmail(email)) {
      return 'Račun s tem e-poštnim naslovom že obstaja.';
    }
    if (this.users.isUsernameTaken(username)) {
      return 'Uporabniško ime je že zasedeno.';
    }
    this.setSession(this.users.create({ username, email }).id);
    return null;
  }

  logout(): void {
    this.setSession(null);
    this.router.navigateByUrl('/');
  }

  private setSession(id: number | null): void {
    this.userId.set(id);
    saveState('session', id);
  }
}
