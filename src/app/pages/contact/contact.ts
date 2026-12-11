import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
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
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';
import {
  faClock,
  faEnvelope,
  faLocationDot,
  faPaperPlane,
} from '@fortawesome/free-solid-svg-icons';

import { NotificationService } from '../../core/services/notification.service';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FaIconComponent,
    PageHeader,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly notify = inject(NotificationService);

  protected readonly contacts = [
    { icon: faEnvelope, label: 'E-pošta', value: 'info@tournamentpro.si' },
    { icon: faDiscord, label: 'Discord', value: 'discord.gg/tournamentpro' },
    { icon: faLocationDot, label: 'Naslov', value: 'Trg republike 1, 1000 Ljubljana' },
    { icon: faClock, label: 'Odzivni čas', value: 'Pon–pet, 9.00–17.00' },
  ];

  protected readonly subjects = [
    'Splošno vprašanje',
    'Postani organizator',
    'Prijava napake',
    'Sodelovanje',
  ];

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: [this.subjects[0]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected readonly faPaperPlane = faPaperPlane;

  protected send(formDirective: FormGroupDirective): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.notify.success('Sporočilo je poslano. Odgovorili ti bomo v najkrajšem možnem času.');
    formDirective.resetForm({ subject: this.subjects[0] });
  }
}
