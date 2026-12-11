import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCalendarDays,
  faEnvelope,
  faFloppyDisk,
  faTrophy,
  faUsers,
  faGamepad,
} from '@fortawesome/free-solid-svg-icons';

import { ROLE_LABELS } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { TeamService } from '../../core/services/team.service';
import { TournamentService } from '../../core/services/tournament.service';
import { UserService } from '../../core/services/user.service';
import { PageHeader } from '../../shared/page-header/page-header';
import { StatCard } from '../../shared/stat-card/stat-card';
import { TeamAvatar } from '../../shared/team-avatar/team-avatar';

@Component({
  selector: 'app-profile',
  imports: [
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FaIconComponent,
    PageHeader,
    StatCard,
    TeamAvatar,
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profile {
  private readonly auth = inject(AuthService);
  private readonly users = inject(UserService);
  private readonly teams = inject(TeamService);
  private readonly tournaments = inject(TournamentService);
  private readonly notify = inject(NotificationService);

  protected readonly user = this.auth.currentUser;
  protected readonly myTeams = computed(() => this.teams.teamsOf(this.user()?.id ?? 0));
  protected readonly roleLabel = computed(() => ROLE_LABELS[this.user()?.role ?? 'user']);
  protected readonly wins = computed(() => {
    const ids = this.myTeams().map((t) => t.id);
    return this.tournaments
      .standings()
      .filter((s) => ids.includes(s.team.id))
      .reduce((sum, s) => sum + s.wins, 0);
  });
  protected readonly tournamentCount = computed(
    () =>
      new Set(
        this.myTeams().flatMap((t) => this.tournaments.tournamentsOfTeam(t.id).map((x) => x.id)),
      ).size,
  );

  protected readonly countries = [
    'Slovenija',
    'Hrvaška',
    'Avstrija',
    'Italija',
    'Madžarska',
    'Drugo',
  ];

  protected readonly form = inject(NonNullableFormBuilder).group({
    username: [
      this.user()?.username ?? '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
        (control: AbstractControl<string>) =>
          this.users.isUsernameTaken(control.value, this.user()?.id) ? { taken: true } : null,
      ],
    ],
    country: [this.user()?.country ?? 'Slovenija'],
    bio: [this.user()?.bio ?? '', Validators.maxLength(200)],
  });

  protected readonly icons = {
    faCalendarDays,
    faEnvelope,
    faFloppyDisk,
    faGamepad,
    faTrophy,
    faUsers,
  };

  protected save(): void {
    const user = this.user();
    if (this.form.invalid || !user) {
      this.form.markAllAsTouched();
      return;
    }
    this.users.updateProfile(user.id, this.form.getRawValue());
    this.form.markAsPristine();
    this.notify.success('Profil je posodobljen.');
  }
}
