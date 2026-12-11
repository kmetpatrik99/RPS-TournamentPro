import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMedal, faRankingStar } from '@fortawesome/free-solid-svg-icons';

import { GameService } from '../../core/services/game.service';
import { TournamentService } from '../../core/services/tournament.service';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { PageHeader } from '../../shared/page-header/page-header';
import { TeamAvatar } from '../../shared/team-avatar/team-avatar';

@Component({
  selector: 'app-leaderboard',
  imports: [
    RouterLink,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    FaIconComponent,
    EmptyState,
    PageHeader,
    TeamAvatar,
  ],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Leaderboard {
  protected readonly gameService = inject(GameService);
  private readonly tournaments = inject(TournamentService);

  protected readonly gameId = signal<number | null>(null);
  protected readonly standings = computed(() => this.tournaments.standingsForGame(this.gameId()));
  protected readonly podium = computed(() => this.standings().slice(0, 3));

  protected readonly columns = ['rank', 'team', 'played', 'wins', 'losses', 'winRate', 'points'];
  protected readonly icons = { faMedal, faRankingStar };
}
