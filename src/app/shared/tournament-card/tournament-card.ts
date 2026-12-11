import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faCalendarDays,
  faSackDollar,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';

import { Tournament } from '../../core/models/models';
import { GameService } from '../../core/services/game.service';
import { TournamentService } from '../../core/services/tournament.service';
import { GameCover } from '../game-cover/game-cover';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-tournament-card',
  imports: [DatePipe, RouterLink, MatProgressBarModule, FaIconComponent, GameCover, StatusBadge],
  templateUrl: './tournament-card.html',
  styleUrl: './tournament-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TournamentCard {
  private readonly games = inject(GameService);
  private readonly tournaments = inject(TournamentService);

  readonly tournament = input.required<Tournament>();

  protected readonly game = computed(() => this.games.byId(this.tournament().gameId));
  protected readonly registered = computed(
    () => this.tournaments.teamIdsOf(this.tournament().id).length,
  );
  protected readonly fill = computed(() => (this.registered() / this.tournament().maxTeams) * 100);

  protected readonly icons = { faArrowRight, faCalendarDays, faSackDollar, faUsers };
}
