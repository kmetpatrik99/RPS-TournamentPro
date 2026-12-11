import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCrown, faTrophy, faUsers } from '@fortawesome/free-solid-svg-icons';

import { Team } from '../../core/models/models';
import { TournamentService } from '../../core/services/tournament.service';
import { UserService } from '../../core/services/user.service';
import { TeamAvatar } from '../team-avatar/team-avatar';

@Component({
  selector: 'app-team-card',
  imports: [RouterLink, FaIconComponent, TeamAvatar],
  templateUrl: './team-card.html',
  styleUrl: './team-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamCard {
  private readonly users = inject(UserService);
  private readonly tournaments = inject(TournamentService);

  readonly team = input.required<Team>();

  protected readonly leader = computed(() => this.users.byId(this.team().leaderId));
  protected readonly wins = computed(
    () => this.tournaments.standings().find((s) => s.team.id === this.team().id)?.wins ?? 0,
  );

  protected readonly icons = { faCrown, faTrophy, faUsers };
}
