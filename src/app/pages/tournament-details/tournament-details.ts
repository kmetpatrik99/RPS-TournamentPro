import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowLeft,
  faCalendarDays,
  faCircleCheck,
  faGavel,
  faSackDollar,
  faShuffle,
  faSitemap,
  faUserTie,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';

import { FORMAT_LABELS, STATUS_LABELS, TournamentStatus } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { GameService } from '../../core/services/game.service';
import { NotificationService } from '../../core/services/notification.service';
import { TeamService } from '../../core/services/team.service';
import { TournamentService } from '../../core/services/tournament.service';
import { UserService } from '../../core/services/user.service';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { GameCover } from '../../shared/game-cover/game-cover';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { TeamAvatar } from '../../shared/team-avatar/team-avatar';
import { Bracket, MatchResult } from './bracket/bracket';

@Component({
  selector: 'app-tournament-details',
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatProgressBarModule,
    MatSelectModule,
    MatTabsModule,
    FaIconComponent,
    Bracket,
    EmptyState,
    GameCover,
    StatusBadge,
    TeamAvatar,
  ],
  templateUrl: './tournament-details.html',
  styleUrl: './tournament-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TournamentDetails {
  protected readonly auth = inject(AuthService);
  private readonly games = inject(GameService);
  private readonly teamService = inject(TeamService);
  private readonly tournaments = inject(TournamentService);
  private readonly users = inject(UserService);
  private readonly notify = inject(NotificationService);

  /** Parameter :id iz poti. */
  readonly id = input.required<string>();

  protected readonly tournament = computed(() => this.tournaments.byId(Number(this.id())));
  protected readonly game = computed(() => this.games.byId(this.tournament()?.gameId));
  protected readonly organizer = computed(() => this.users.byId(this.tournament()?.organizerId));
  protected readonly teams = computed(() => this.tournaments.teamsOf(Number(this.id())));
  protected readonly matches = computed(() => this.tournaments.matchesOf(Number(this.id())));
  protected readonly isFull = computed(
    () => this.teams().length >= (this.tournament()?.maxTeams ?? 0),
  );

  protected readonly canManage = computed(() => {
    const user = this.auth.currentUser();
    return (
      !!user &&
      (user.role === 'admin' ||
        (user.role === 'organizer' && user.id === this.tournament()?.organizerId))
    );
  });

  /** Ekipe, ki jih vodi prijavljeni uporabnik, razdeljene na prijavljene in neprijavljene. */
  private readonly myTeams = computed(() => {
    const user = this.auth.currentUser();
    return user ? this.teamService.ledBy(user.id) : [];
  });
  private readonly registeredIds = computed(() => this.tournaments.teamIdsOf(Number(this.id())));
  protected readonly myRegistered = computed(() =>
    this.myTeams().filter((t) => this.registeredIds().includes(t.id)),
  );
  protected readonly myAvailable = computed(() =>
    this.myTeams().filter((t) => !this.registeredIds().includes(t.id)),
  );
  protected readonly selectedTeam = signal<number | null>(null);

  protected readonly statuses = Object.entries(STATUS_LABELS) as [TournamentStatus, string][];
  protected readonly formatLabels = FORMAT_LABELS;
  protected readonly icons = {
    faArrowLeft,
    faCalendarDays,
    faCircleCheck,
    faGavel,
    faSackDollar,
    faShuffle,
    faSitemap,
    faUserTie,
    faUsers,
  };

  constructor() {
    const title = inject(Title);
    effect(() => {
      const name = this.tournament()?.name;
      if (name) title.setTitle(`${name} | TournamentPro`);
    });
  }

  protected registerTeam(): void {
    const teamId = this.selectedTeam() ?? this.myAvailable()[0]?.id;
    const tournament = this.tournament();
    if (!teamId || !tournament) return;

    const error = this.tournaments.register(tournament.id, teamId);
    if (error) {
      this.notify.error(error);
    } else {
      this.notify.success(`Ekipa ${this.teamService.byId(teamId)?.name} je prijavljena na turnir.`);
      this.selectedTeam.set(null);
    }
  }

  protected unregisterTeam(teamId: number): void {
    this.tournaments.unregister(Number(this.id()), teamId);
    this.notify.success('Prijava ekipe je preklicana.');
  }

  protected changeStatus(status: TournamentStatus): void {
    this.tournaments.setStatus(Number(this.id()), status);
    this.notify.success(`Stanje turnirja: ${STATUS_LABELS[status]}.`);
  }

  protected generateBracket(): void {
    const error = this.tournaments.generateBracket(Number(this.id()));
    if (error) {
      this.notify.error(error);
    } else {
      this.notify.success('Turnirski žreb je ustvarjen. Turnir je zdaj v teku.');
    }
  }

  protected reportResult(result: MatchResult): void {
    this.tournaments.reportResult(result.matchId, result.score1, result.score2);
    this.notify.success('Rezultat je shranjen.');
  }
}
