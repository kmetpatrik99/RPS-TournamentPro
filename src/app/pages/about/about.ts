import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faChartLine,
  faClipboardCheck,
  faCrown,
  faGamepad,
  faShieldHalved,
  faSitemap,
  faUser,
  faUserTie,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';

import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-about',
  imports: [RouterLink, MatButtonModule, MatExpansionModule, FaIconComponent, PageHeader],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly features = [
    {
      icon: faGamepad,
      title: 'Šest priljubljenih iger',
      text: 'CS2, Valorant, Fortnite, League of Legends, Rocket League in EA Sports FC.',
    },
    {
      icon: faUsers,
      title: 'Upravljanje ekip',
      text: 'Ustvari ekipo, določi oznako in sprejmi nove člane.',
    },
    {
      icon: faClipboardCheck,
      title: 'Prijave na turnirje',
      text: 'Vodja ekipe jo prijavi na turnir, sistem pa skrbi za prosta mesta.',
    },
    {
      icon: faSitemap,
      title: 'Samodejni žreb',
      text: 'Izločilni sistem s prostimi krogi za poljubno število ekip.',
    },
    {
      icon: faChartLine,
      title: 'Rezultati in lestvica',
      text: 'Zmagovalci samodejno napredujejo, lestvica se sproti posodablja.',
    },
    {
      icon: faShieldHalved,
      title: 'Administracija',
      text: 'Upravljanje uporabnikov, vlog, iger in vseh turnirjev.',
    },
  ];

  protected readonly roles = [
    {
      icon: faUser,
      name: 'Uporabnik',
      rights: [
        'Ureja svoj profil',
        'Ustvari ekipo ali se ji pridruži',
        'Pregleduje turnirje in rezultate',
      ],
    },
    {
      icon: faCrown,
      name: 'Vodja ekipe',
      rights: ['Upravlja člane ekipe', 'Prijavi ekipo na turnir', 'Prekliče prijavo ekipe'],
    },
    {
      icon: faUserTie,
      name: 'Organizator',
      rights: ['Ustvarja turnirje', 'Ustvari turnirski žreb', 'Vpisuje rezultate tekem'],
    },
    {
      icon: faShieldHalved,
      name: 'Administrator',
      rights: [
        'Upravlja uporabnike in vloge',
        'Dodaja in odstranjuje igre',
        'Upravlja vse turnirje',
      ],
    },
  ];

  protected readonly faq = [
    {
      q: 'Ali je uporaba platforme brezplačna?',
      a: 'Da. Registracija, ustvarjanje ekip in prijava na turnirje so brezplačni.',
    },
    {
      q: 'Kako prijavim ekipo na turnir?',
      a: 'Ustvari ekipo (s tem postaneš njen vodja), odpri turnir s stanjem »Prijave odprte« in v stranskem delu izberi ekipo.',
    },
    {
      q: 'Kako postanem organizator?',
      a: 'Pošlji prošnjo prek kontaktnega obrazca. Administrator ti dodeli vlogo organizatorja.',
    },
    {
      q: 'Kaj se zgodi, če je ekip manj kot mest v žrebu?',
      a: 'Žreb manjkajoča mesta zapolni s prostimi krogi – ekipe s prostim krogom samodejno napredujejo.',
    },
    {
      q: 'Ali so podatki shranjeni na strežniku?',
      a: 'V trenutni različici se podatki shranjujejo lokalno v brskalniku. Povezava z Node.js strežnikom in MySQL bazo sledi v nadaljnjem razvoju.',
    },
  ];
}
