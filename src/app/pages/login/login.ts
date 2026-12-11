import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash, faRightToBracket } from '@fortawesome/free-solid-svg-icons';

import { DEMO_ACCOUNTS } from '../../core/data/mock-data';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { AuthShell } from '../../shared/auth-shell/auth-shell';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    FaIconComponent,
    AuthShell,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly notify = inject(NotificationService);
  private readonly router = inject(Router);

  /** Parameter ?redirect= – stran, na katero se uporabnik vrne po prijavi. */
  readonly redirect = input<string>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  protected readonly error = signal<string | null>(null);
  protected readonly showPassword = signal(false);
  protected readonly demoAccounts = DEMO_ACCOUNTS;
  protected readonly icons = { faEye, faEyeSlash, faRightToBracket };

  protected fillDemo(email: string): void {
    this.form.patchValue({ email, password: 'demo123' });
    this.error.set(null);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, password } = this.form.getRawValue();
    const error = this.auth.login(email, password);
    this.error.set(error);
    if (!error) {
      this.notify.success(`Dobrodošel nazaj, ${this.auth.currentUser()?.username}!`);
      this.router.navigateByUrl(this.redirect() ?? '/dashboard');
    }
  }
}
