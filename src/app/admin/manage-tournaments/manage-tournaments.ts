import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEye, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';

import { STATUS_LABELS, Tournament, TournamentStatus } from '../../core/models/models';
import { GameService } from '../../core/services/game.service';
import { NotificationService } from '../../core/services/notification.service';
import { TournamentService } from '../../core/services/tournament.service';
import { GameCover } from '../../shared/game-cover/game-cover';

@Component({
  selector: 'app-manage-tournaments',
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatSelectModule,
    MatTableModule,
    MatTooltipModule,
    FaIconComponent,
    GameCover,
  ],
  templateUrl: './manage-tournaments.html',
  styleUrl: './manage-tournaments.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageTournaments {
  protected readonly tournaments = inject(TournamentService);
  protected readonly games = inject(GameService);
  private readonly notify = inject(NotificationService);

  protected readonly statuses = Object.entries(STATUS_LABELS) as [TournamentStatus, string][];
  protected readonly columns = ['name', 'date', 'teams', 'status', 'actions'];
  protected readonly icons = { faEye, faPlus, faTrash };

  protected changeStatus(tournament: Tournament, status: TournamentStatus): void {
    this.tournaments.setStatus(tournament.id, status);
    this.notify.success(`${tournament.name}: ${STATUS_LABELS[status]}.`);
  }

  protected remove(tournament: Tournament): void {
    this.tournaments.remove(tournament.id);
    this.notify.success(`Turnir ${tournament.name} je izbrisan.`);
  }
}
