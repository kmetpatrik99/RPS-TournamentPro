import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCheck, faTrophy } from '@fortawesome/free-solid-svg-icons';

/** Skupna postavitev za prijavo in registracijo. Obrazec se vstavi prek <ng-content>. */
@Component({
  selector: 'app-auth-shell',
  imports: [FaIconComponent],
  templateUrl: './auth-shell.html',
  styleUrl: './auth-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthShell {
  readonly title = input.required<string>();
  readonly subtitle = input('');

  protected readonly perks = [
    'Prijava ekip na turnirje v nekaj klikih',
    'Turnirski žreb in rezultati v živo',
    'Lestvica ekip in osebna statistika',
  ];
  protected readonly icons = { faCheck, faTrophy };
}
