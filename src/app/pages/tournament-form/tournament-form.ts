import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faFloppyDisk } from '@fortawesome/free-solid-svg-icons';

import { FORMAT_LABELS, Tournament, TournamentFormat } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { GameService } from '../../core/services/game.service';
import { NotificationService } from '../../core/services/notification.service';
import { TournamentService } from '../../core/services/tournament.service';
import { PageHeader } from '../../shared/page-header/page-header';
import { TournamentCard } from '../../shared/tournament-card/tournament-card';

interface FormValue {
  name: string;
  gameId: number;
  description: string;
  date: Date | null;
  time: string;
  maxTeams: number;
  format: TournamentFormat;
  prizePool: string;
  rules: string;
}

function futureDate(control: AbstractControl<Date | null>): ValidationErrors | null {
  const value = control.value;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return value && value < today ? { past: true } : null;
}

@Component({
  selector: 'app-tournament-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FaIconComponent,
    PageHeader,
    TournamentCard,
  ],
  templateUrl: './tournament-form.html',
  styleUrl: './tournament-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TournamentForm {
  private readonly auth = inject(AuthService);
  private readonly tournaments = inject(TournamentService);
  private readonly notify = inject(NotificationService);
  private readonly router = inject(Router);
  protected readonly games = inject(GameService);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(60)]],
    gameId: [this.games.games()[0]?.id ?? 0, Validators.required],
    description: ['', [Validators.required, Validators.minLength(20)]],
    date: [null as Date | null, [Validators.required, futureDate]],
    time: ['18:00', Validators.required],
    maxTeams: [8, Validators.required],
    format: ['single-elimination' as TournamentFormat, Validators.required],
    prizePool: ['100 €'],
    rules: ['Zamuda več kot 15 minut pomeni predajo tekme.\nRezultat tekme potrdi organizator.'],
  });

  protected readonly teamSizes = [4, 8, 16, 32];
  protected readonly formats = Object.entries(FORMAT_LABELS) as [TournamentFormat, string][];
  protected readonly icons = { faCalendarDays, faFloppyDisk };
  protected readonly minDate = new Date();

  private readonly value = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  /** Predogled kartice turnirja med izpolnjevanjem obrazca. */
  protected readonly preview = computed<Tournament>(() => {
    const value = { ...this.form.getRawValue(), ...this.value() };
    return {
      ...this.toTournament(value),
      id: 0,
      status: 'open',
    };
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const tournament = this.tournaments.create(this.toTournament(this.form.getRawValue()));
    this.notify.success(`Turnir »${tournament.name}« je ustvarjen.`);
    this.router.navigate(['/tournaments', tournament.id]);
  }

  private toTournament(value: FormValue): Omit<Tournament, 'id' | 'status'> {
    const date = value.date ?? new Date();
    const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return {
      name: value.name.trim() || 'Ime turnirja',
      description: value.description.trim(),
      gameId: Number(value.gameId),
      organizerId: this.auth.currentUser()?.id ?? 0,
      startDate: `${day}T${value.time}`,
      maxTeams: Number(value.maxTeams),
      format: value.format,
      prizePool: value.prizePool.trim() || '—',
      rules: value.rules
        .split('\n')
        .map((rule) => rule.trim())
        .filter(Boolean),
    };
  }
}
