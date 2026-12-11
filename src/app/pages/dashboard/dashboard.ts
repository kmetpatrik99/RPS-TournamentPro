import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faClipboardList,
  faGamepad,
  faPlus,
  faShieldHalved,
  faTrophy,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';

import { ROLE_LABELS, Tournament } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { TeamService } from '../../core/services/team.service';
import { TournamentService } from '../../core/services/tournament.service';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { PageHeader } from '../../shared/page-header/page-header';
import { StatCard } from '../../shared/stat-card/stat-card';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { TeamAvatar } from '../../shared/team-avatar/team-avatar';
import { TeamCard } from '../../shared/team-card/team-card';
import { TournamentCard } from '../../shared/tournament-card/tournament-card';

@Component({
  selector: 'app-dashboard',
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    FaIconComponent,
    EmptyState,
    PageHeader,
    StatCard,
    StatusBadge,
    TeamAvatar,
    TeamCard,
    TournamentCard,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  protected readonly auth = inject(AuthService);
  protected readonly teamService = inject(TeamService);
  private readonly tournaments = inject(TournamentService);

  private readonly userId = computed(() => this.auth.currentUser()?.id ?? 0);

  protected readonly myTeams = computed(() => this.teamService.teamsOf(this.userId()));
  private readonly myTeamIds = computed(() => this.myTeams().map((t) => t.id));

  protected readonly myTournaments = computed(() => {
    const unique = new Map<number, Tournament>();
    this.myTeamIds().forEach((id) =>
      this.tournaments.tournamentsOfTeam(id).forEach((t) => unique.set(t.id, t)),
    );
    return [...unique.values()].sort((a, b) => b.startDate.localeCompare(a.startDate));
  });

  protected readonly activeTournaments = computed(() =>
    this.myTournaments().filter((t) => t.status !== 'finished'),
  );

  protected readonly upcomingMatches = computed(() =>
    this.tournaments.pendingMatchesOf(this.myTeamIds()).map((match) => ({
      match,
      tournament: this.tournaments.byId(match.tournamentId),
    })),
  );

  protected readonly record = computed(() => {
    const mine = this.tournaments.standings().filter((s) => this.myTeamIds().includes(s.team.id));
    return {
      wins: mine.reduce((sum, s) => sum + s.wins, 0),
      played: mine.reduce((sum, s) => sum + s.played, 0),
    };
  });

  protected readonly organized = computed(() =>
    this.tournaments.tournaments().filter((t) => t.organizerId === this.userId()),
  );

  protected readonly roleLabel = computed(() => ROLE_LABELS[this.auth.role() ?? 'user']);
  protected readonly icons = {
    faClipboardList,
    faGamepad,
    faPlus,
    faShieldHalved,
    faTrophy,
    faUsers,
  };
}
