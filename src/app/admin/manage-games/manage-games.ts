import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  FormGroupDirective,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';

import { Game, GameIcon } from '../../core/models/models';
import { GameService } from '../../core/services/game.service';
import { NotificationService } from '../../core/services/notification.service';
import { TournamentService } from '../../core/services/tournament.service';
import { GameCover, GAME_ICONS } from '../../shared/game-cover/game-cover';

@Component({
  selector: 'app-manage-games',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    FaIconComponent,
    GameCover,
  ],
  templateUrl: './manage-games.html',
  styleUrl: './manage-games.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageGames {
  private readonly gameService = inject(GameService);
  private readonly tournaments = inject(TournamentService);
  private readonly notify = inject(NotificationService);

  protected readonly games = computed(() =>
    this.gameService.games().map((game) => ({
      game,
      count: this.tournaments.tournaments().filter((t) => t.gameId === game.id).length,
    })),
  );

  protected readonly iconOptions = Object.entries(GAME_ICONS).map(([key, icon]) => ({
    key: key as GameIcon,
    icon,
  }));

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    genre: ['', Validators.required],
    description: [''],
    icon: ['gamepad' as GameIcon],
    color: ['#8b5cf6'],
  });

  protected readonly icons = { faPlus, faTrash };

  protected add(formDirective: FormGroupDirective): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const game = this.gameService.add(this.form.getRawValue());
    this.notify.success(`Igra ${game.name} je dodana.`);
    formDirective.resetForm({ icon: 'gamepad', color: '#8b5cf6' });
  }

  protected remove(game: Game, count: number): void {
    if (count > 0) {
      this.notify.error('Igre ni mogoče odstraniti, ker obstajajo turnirji zanjo.');
      return;
    }
    this.gameService.remove(game.id);
    this.notify.success(`Igra ${game.name} je odstranjena.`);
  }
}
