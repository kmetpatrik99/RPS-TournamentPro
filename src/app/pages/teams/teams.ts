import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faPlus, faUsers } from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { TeamService } from '../../core/services/team.service';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { PageHeader } from '../../shared/page-header/page-header';
import { TeamCard } from '../../shared/team-card/team-card';

@Component({
  selector: 'app-teams',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FaIconComponent,
    EmptyState,
    PageHeader,
    TeamCard,
  ],
  templateUrl: './teams.html',
  styleUrl: './teams.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Teams {
  protected readonly auth = inject(AuthService);
  private readonly teamService = inject(TeamService);
  private readonly notify = inject(NotificationService);
  private readonly router = inject(Router);

  protected readonly search = signal('');
  protected readonly showCreate = signal(false);

  protected readonly teams = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.teamService
      .teams()
      .filter(
        (t) => !term || t.name.toLowerCase().includes(term) || t.tag.toLowerCase().includes(term),
      );
  });

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30),
        (control: AbstractControl<string>) =>
          this.teamService.isNameTaken(control.value) ? { taken: true } : null,
      ],
    ],
    tag: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9]{2,4}$/)]],
  });

  protected readonly icons = { faMagnifyingGlass, faPlus, faUsers };

  protected openCreate(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login'], { queryParams: { redirect: '/teams' } });
      return;
    }
    this.showCreate.update((open) => !open);
  }

  protected create(): void {
    const user = this.auth.currentUser();
    if (this.form.invalid || !user) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, tag } = this.form.getRawValue();
    const team = this.teamService.create(name, tag, user.id);
    this.notify.success(`Ekipa ${team.name} je ustvarjena. Ti si njen vodja.`);
    this.router.navigate(['/teams', team.id]);
  }
}
