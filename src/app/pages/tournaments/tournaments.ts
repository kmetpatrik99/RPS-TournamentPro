import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faPlus, faTrophy } from '@fortawesome/free-solid-svg-icons';

import { TournamentStatus } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { GameService } from '../../core/services/game.service';
import { TournamentService } from '../../core/services/tournament.service';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { PageHeader } from '../../shared/page-header/page-header';
import { TournamentCard } from '../../shared/tournament-card/tournament-card';

type StatusFilter = TournamentStatus | 'all';
type SortOption = 'date' | 'name' | 'prize';

@Component({
  selector: 'app-tournaments',
  imports: [
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FaIconComponent,
    PageHeader,
    TournamentCard,
    EmptyState,
  ],
  templateUrl: './tournaments.html',
  styleUrl: './tournaments.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tournaments {
  protected readonly auth = inject(AuthService);
  protected readonly gameService = inject(GameService);
  private readonly tournamentService = inject(TournamentService);

  /** Parameter ?game= iz URL-ja (npr. ob kliku na igro na domači strani). */
  readonly game = input<string>();

  protected readonly search = signal('');
  protected readonly gameId = linkedSignal<number | null>(() =>
    this.game() ? Number(this.game()) : null,
  );
  protected readonly status = signal<StatusFilter>('all');
  protected readonly sort = signal<SortOption>('date');

  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const gameId = this.gameId();
    const status = this.status();

    return this.tournamentService
      .tournaments()
      .filter((t) => !term || t.name.toLowerCase().includes(term))
      .filter((t) => gameId === null || t.gameId === gameId)
      .filter((t) => status === 'all' || t.status === status)
      .sort((a, b) => {
        if (this.sort() === 'name') return a.name.localeCompare(b.name);
        if (this.sort() === 'prize') return parseInt(b.prizePool) - parseInt(a.prizePool);
        return a.startDate.localeCompare(b.startDate);
      });
  });

  protected readonly icons = { faMagnifyingGlass, faPlus, faTrophy };

  protected resetFilters(): void {
    this.search.set('');
    this.gameId.set(null);
    this.status.set('all');
  }
}
