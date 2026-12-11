import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faChartPie, faGamepad, faTrophy, faUsers } from '@fortawesome/free-solid-svg-icons';

import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatTabsModule, FaIconComponent, PageHeader],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLayout {
  protected readonly links = [
    { path: '/admin', label: 'Pregled', icon: faChartPie, exact: true },
    { path: '/admin/users', label: 'Uporabniki', icon: faUsers, exact: false },
    { path: '/admin/games', label: 'Igre', icon: faGamepad, exact: false },
    { path: '/admin/tournaments', label: 'Turnirji', icon: faTrophy, exact: false },
  ];
}
