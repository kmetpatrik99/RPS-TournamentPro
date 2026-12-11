import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faDiscord, faInstagram, faTwitch, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faTrophy } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, FaIconComponent],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly faTrophy = faTrophy;

  protected readonly socials = [
    { label: 'Discord', icon: faDiscord },
    { label: 'Twitch', icon: faTwitch },
    { label: 'YouTube', icon: faYoutube },
    { label: 'Instagram', icon: faInstagram },
  ];

  protected readonly columns = [
    {
      title: 'Platforma',
      links: [
        { label: 'Turnirji', path: '/tournaments' },
        { label: 'Ekipe', path: '/teams' },
        { label: 'Lestvica', path: '/leaderboard' },
      ],
    },
    {
      title: 'Informacije',
      links: [
        { label: 'O platformi', path: '/about' },
        { label: 'Pogosta vprašanja', path: '/about' },
        { label: 'Kontakt', path: '/contact' },
      ],
    },
    {
      title: 'Račun',
      links: [
        { label: 'Prijava', path: '/login' },
        { label: 'Registracija', path: '/register' },
        { label: 'Moja plošča', path: '/dashboard' },
      ],
    },
  ];
}
