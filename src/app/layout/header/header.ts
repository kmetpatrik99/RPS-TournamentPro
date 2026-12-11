import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBars,
  faChevronDown,
  faGaugeHigh,
  faPlus,
  faRightFromBracket,
  faShieldHalved,
  faTrophy,
  faUser,
} from '@fortawesome/free-solid-svg-icons';

import { ROLE_LABELS } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    FaIconComponent,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly auth = inject(AuthService);

  protected readonly links = [
    { path: '/', label: 'Domov', exact: true },
    { path: '/tournaments', label: 'Turnirji', exact: false },
    { path: '/teams', label: 'Ekipe', exact: false },
    { path: '/leaderboard', label: 'Lestvica', exact: false },
    { path: '/about', label: 'O platformi', exact: false },
  ];

  protected readonly initials = computed(() =>
    (this.auth.currentUser()?.username ?? '?').slice(0, 2).toUpperCase(),
  );
  protected readonly roleLabel = computed(() => {
    const role = this.auth.role();
    return role ? ROLE_LABELS[role] : '';
  });

  protected readonly icons = {
    faBars,
    faChevronDown,
    faGaugeHigh,
    faPlus,
    faRightFromBracket,
    faShieldHalved,
    faTrophy,
    faUser,
  };
}
