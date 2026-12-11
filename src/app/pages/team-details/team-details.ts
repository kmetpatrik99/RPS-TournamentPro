import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowLeft,
  faChartLine,
  faCrown,
  faRightFromBracket,
  faTrash,
  faTrophy,
  faUserPlus,
  faUsers,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

import { User } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { TeamService } from '../../core/services/team.service';
import { TournamentService } from '../../core/services/tournament.service';
import { UserService } from '../../core/services/user.service';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { StatCard } from '../../shared/stat-card/stat-card';
import { TeamAvatar } from '../../shared/team-avatar/team-avatar';
import { TournamentCard } from '../../shared/tournament-card/tournament-card';

@Component({
  selector: 'app-team-details',
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatListModule,
    FaIconComponent,
    EmptyState,
    StatCard,
    TeamAvatar,
    TournamentCard,
  ],
  templateUrl: './team-details.html',
  styleUrl: './team-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamDetails {
  protected readonly auth = inject(AuthService);
  private readonly teams = inject(TeamService);
  private readonly tournaments = inject(TournamentService);
  private readonly users = inject(UserService);
  private readonly notify = inject(NotificationService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  protected readonly team = computed(() => this.teams.byId(Number(this.id())));
  protected readonly members = computed(() =>
    (this.team()?.memberIds ?? []).map((id) => this.users.byId(id)).filter((u): u is User => !!u),
  );
  protected readonly teamTournaments = computed(() =>
    this.tournaments.tournamentsOfTeam(Number(this.id())),
  );
  protected readonly standing = computed(() =>
    this.tournaments.standings().find((s) => s.team.id === Number(this.id())),
  );

  protected readonly userId = computed(() => this.auth.currentUser()?.id ?? null);
  protected readonly isLeader = computed(
    () => this.userId() !== null && this.team()?.leaderId === this.userId(),
  );
  protected readonly isMember = computed(
    () => this.team()?.memberIds.includes(this.userId() ?? -1) ?? false,
  );

  protected readonly icons = {
    faArrowLeft,
    faChartLine,
    faCrown,
    faRightFromBracket,
    faTrash,
    faTrophy,
    faUserPlus,
    faUsers,
    faXmark,
  };

  constructor() {
    const title = inject(Title);
    effect(() => {
      const name = this.team()?.name;
      if (name) title.setTitle(`${name} | TournamentPro`);
    });
  }

  protected join(): void {
    const userId = this.userId();
    if (userId === null) {
      this.router.navigate(['/login'], { queryParams: { redirect: `/teams/${this.id()}` } });
      return;
    }
    this.teams.join(Number(this.id()), userId);
    this.notify.success(`Pridružil si se ekipi ${this.team()?.name}.`);
  }

  protected leave(): void {
    const userId = this.userId();
    if (userId !== null) {
      this.teams.removeMember(Number(this.id()), userId);
      this.notify.success('Zapustil si ekipo.');
    }
  }

  protected removeMember(member: User): void {
    this.teams.removeMember(Number(this.id()), member.id);
    this.notify.success(`${member.username} ni več član ekipe.`);
  }

  protected deleteTeam(): void {
    this.teams.remove(Number(this.id()));
    this.notify.success('Ekipa je izbrisana.');
    this.router.navigateByUrl('/teams');
  }
}
