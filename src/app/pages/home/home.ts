import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faBolt,
  faClipboardCheck,
  faSitemap,
  faUserPlus,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '../../core/services/auth.service';
import { GameService } from '../../core/services/game.service';
import { TeamService } from '../../core/services/team.service';
import { TournamentService } from '../../core/services/tournament.service';
import { UserService } from '../../core/services/user.service';
import { GameCover } from '../../shared/game-cover/game-cover';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { TeamAvatar } from '../../shared/team-avatar/team-avatar';
import { TournamentCard } from '../../shared/tournament-card/tournament-card';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatButtonModule,
    FaIconComponent,
    TournamentCard,
    GameCover,
    StatusBadge,
    TeamAvatar,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly auth = inject(AuthService);
  protected readonly gameService = inject(GameService);
  protected readonly teamService = inject(TeamService);
  private readonly tournamentService = inject(TournamentService);
  private readonly userService = inject(UserService);

  protected readonly featured = computed(() => this.tournamentService.upcoming().slice(0, 3));

  protected readonly stats = computed(() => [
    { value: this.tournamentService.tournaments().length, label: 'turnirjev' },
    { value: this.teamService.teams().length, label: 'ekip' },
    { value: this.userService.users().length, label: 'igralcev' },
  ]);

  /** Prva tekma turnirja v teku, ki še čaka na rezultat – prikaz v glavnem delu strani. */
  protected readonly liveMatch = computed(() => {
    const live = this.tournamentService.tournaments().find((t) => t.status === 'live');
    const match =
      live &&
      this.tournamentService.matchesOf(live.id).find((m) => !m.winnerId && m.team1Id && m.team2Id);
    return live && match
      ? {
          tournament: live,
          team1: this.teamService.byId(match.team1Id),
          team2: this.teamService.byId(match.team2Id),
        }
      : null;
  });

  protected readonly games = computed(() =>
    this.gameService.games().map((game) => ({
      game,
      count: this.tournamentService.tournaments().filter((t) => t.gameId === game.id).length,
    })),
  );

  protected readonly steps = [
    { icon: faUserPlus, title: 'Ustvari račun', text: 'Registracija traja manj kot minuto.' },
    { icon: faUsers, title: 'Sestavi ekipo', text: 'Ustvari ekipo ali se pridruži obstoječi.' },
    {
      icon: faClipboardCheck,
      title: 'Prijavi se',
      text: 'Izberi turnir in rezerviraj mesto za ekipo.',
    },
    { icon: faSitemap, title: 'Tekmuj', text: 'Spremljaj žreb, rezultate in lestvico.' },
  ];

  protected readonly icons = { faArrowRight, faBolt };
}
