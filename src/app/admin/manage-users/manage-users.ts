import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faTrash } from '@fortawesome/free-solid-svg-icons';

import { ROLE_LABELS, User, UserRole } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { TeamService } from '../../core/services/team.service';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-manage-users',
  imports: [
    DatePipe,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatTooltipModule,
    FaIconComponent,
  ],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageUsers {
  private readonly userService = inject(UserService);
  private readonly teams = inject(TeamService);
  private readonly notify = inject(NotificationService);
  protected readonly auth = inject(AuthService);

  protected readonly search = signal('');
  protected readonly users = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.userService
      .users()
      .filter((u) => !term || u.username.toLowerCase().includes(term) || u.email.includes(term));
  });

  protected readonly roles = Object.entries(ROLE_LABELS) as [UserRole, string][];
  protected readonly columns = ['user', 'role', 'createdAt', 'actions'];
  protected readonly icons = { faMagnifyingGlass, faTrash };

  protected changeRole(user: User, role: UserRole): void {
    this.userService.setRole(user.id, role);
    this.notify.success(`${user.username} ima zdaj vlogo ${ROLE_LABELS[role]}.`);
  }

  protected remove(user: User): void {
    if (this.teams.ledBy(user.id).length) {
      this.notify.error('Uporabnik vodi ekipo. Najprej izbriši ali prenesi njegove ekipe.');
      return;
    }
    this.teams.teamsOf(user.id).forEach((team) => this.teams.removeMember(team.id, user.id));
    this.userService.remove(user.id);
    this.notify.success(`Uporabnik ${user.username} je odstranjen.`);
  }
}
