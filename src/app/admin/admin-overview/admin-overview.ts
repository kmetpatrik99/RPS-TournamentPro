import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowsRotate,
  faGamepad,
  faTrophy,
  faUsers,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons';

import { ROLE_LABELS, UserRole } from '../../core/models/models';
import { GameService } from '../../core/services/game.service';
import { TeamService } from '../../core/services/team.service';
import { TournamentService } from '../../core/services/tournament.service';
import { UserService } from '../../core/services/user.service';
import { clearState } from '../../core/utils/storage';
import { StatCard } from '../../shared/stat-card/stat-card';
import { StatusBadge } from '../../shared/status-badge/status-badge';

@Component({
  selector: 'app-admin-overview',
  imports: [DatePipe, RouterLink, MatButtonModule, FaIconComponent, StatCard, StatusBadge],
  templateUrl: './admin-overview.html',
  styleUrl: './admin-overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminOverview {
  protected readonly users = inject(UserService);
  protected readonly teams = inject(TeamService);
  protected readonly games = inject(GameService);
  protected readonly tournaments = inject(TournamentService);

  protected readonly roles = computed(() => {
    const all = this.users.users();
    return (Object.keys(ROLE_LABELS) as UserRole[]).map((role) => {
      const count = all.filter((u) => u.role === role).length;
      return {
        label: ROLE_LABELS[role],
        count,
        percent: all.length ? (count / all.length) * 100 : 0,
      };
    });
  });

  protected readonly latest = computed(() =>
    [...this.tournaments.tournaments()]
      .sort((a, b) => b.startDate.localeCompare(a.startDate))
      .slice(0, 5),
  );

  protected readonly icons = { faArrowsRotate, faGamepad, faTrophy, faUsers, faUserShield };

  /** Ponastavi vzorčne podatke (izbriše shranjeno stanje v brskalniku). */
  protected resetData(): void {
    clearState();
    location.assign('/');
  }
}
