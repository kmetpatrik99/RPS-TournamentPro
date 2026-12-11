# TournamentPro

**TournamentPro** je spletna aplikacija za organizacijo in spremljanje gaming oziroma eSports turnirjev. Igralci na enem mestu ustvarjajo ekipe, jih prijavljajo na turnirje ter spremljajo žreb, rezultate in lestvico. Organizatorji ustvarjajo turnirje in vpisujejo rezultate, administrator pa upravlja uporabnike, igre in vse turnirje.

Projekt vsebuje **čelni del (frontend)**, izdelan v Angularju 20. Zaledni del (Node.js) in podatkovna baza (MySQL) sta načrtovana za nadaljnji razvoj. Do takrat aplikacija deluje z vzorčnimi podatki, ki se shranjujejo v brskalniku (`localStorage`).

![Domača stran](docs/screenshots/home.png)

---

## Kazalo

1. [Problem in ciljna skupina](#1-problem-in-ciljna-skupina)
2. [Funkcionalnosti](#2-funkcionalnosti)
3. [Uporabniške vloge in pravice](#3-uporabniške-vloge-in-pravice)
4. [Podatkovni model](#4-podatkovni-model)
5. [Angular komponente](#5-angular-komponente)
6. [Strani in usmerjanje](#6-strani-in-usmerjanje)
7. [Tehnologije in knjižnice](#7-tehnologije-in-knjižnice)
8. [Namestitev in zagon](#8-namestitev-in-zagon)
9. [Demo računi](#9-demo-računi)
10. [Organizacija dela](#10-organizacija-dela)
11. [Tedenski dnevnik napredka](#11-tedenski-dnevnik-napredka)
12. [Neimplementirano in nadaljnji razvoj](#12-neimplementirano-in-nadaljnji-razvoj)

---

## 1. Problem in ciljna skupina

### Problem

Organizacija gaming turnirjev je zamudna. Prijave ekip, razporedi tekem in rezultati se pogosto vodijo v različnih preglednicah, na spletnih straneh in v klepetalnicah (Discord, WhatsApp). Igralci zato težko najdejo aktualne podatke, organizatorji pa porabijo veliko časa za ročno vodenje prijav in žreba.

### Rešitev

TournamentPro združi celoten potek turnirja v eno platformo: od prijave ekipe, prek samodejnega žreba, do vpisa rezultatov in lestvice.

### Ciljna skupina

- igralci računalniških in konzolnih iger,
- gaming ekipe in skupine prijateljev,
- organizatorji turnirjev, gaming društva in eSports skupnosti.

---

## 2. Funkcionalnosti

| Funkcionalnost | Opis | Stanje v čelnem delu |
| --- | --- | --- |
| Registracija, prijava, odjava | Obrazca z validacijo, seja v brskalniku | ✅ simulirano |
| Pregled turnirjev | Iskanje, filtriranje po igri in stanju, razvrščanje | ✅ |
| Podrobnosti turnirja | Opis, pravila, prijavljene ekipe, žreb | ✅ |
| Ustvarjanje turnirjev | Obrazec za organizatorja s predogledom kartice | ✅ |
| Izbira igre | 6 predvidenih iger; administrator jih lahko dodaja | ✅ |
| Ekipe | Ustvarjanje ekipe, pridružitev, izstop, odstranjevanje članov | ✅ |
| Prijava ekip na turnir | Vodja ekipe prijavi/odjavi ekipo, prikaz prostih mest | ✅ |
| Turnirski žreb | Samodejni izločilni sistem s prostimi krogi (bye) | ✅ |
| Rezultati tekem | Organizator vpiše rezultat, zmagovalec napreduje | ✅ |
| Lestvica ekip | Točke, zmage, porazi, uspešnost, filter po igri | ✅ |
| Uporabniški profil | Urejanje podatkov in osebna statistika | ✅ |
| Nadzorna plošča | Moje ekipe, prijave, naslednje tekme | ✅ |
| Administracija | Uporabniki in vloge, igre, turnirji | ✅ |
| Informacijske strani | O platformi, pogosta vprašanja, kontakt | ✅ |

---

## 3. Uporabniške vloge in pravice

| Pravica | Gost | Uporabnik | Vodja ekipe* | Organizator | Administrator |
| --- | :-: | :-: | :-: | :-: | :-: |
| Pregled turnirjev, ekip, lestvice | ✅ | ✅ | ✅ | ✅ | ✅ |
| Urejanje profila, nadzorna plošča | | ✅ | ✅ | ✅ | ✅ |
| Ustvarjanje ekipe, pridružitev ekipi | | ✅ | ✅ | ✅ | ✅ |
| Prijava ekipe na turnir, upravljanje članov | | | ✅ | ✅ | ✅ |
| Ustvarjanje turnirjev, žreb, vpis rezultatov | | | | ✅ (svoji turnirji) | ✅ (vsi) |
| Upravljanje uporabnikov, vlog in iger | | | | | ✅ |

\* *Vodja ekipe ni ločena sistemska vloga, ampak pravica uporabnika, ki je ustvaril ekipo.*

Zaščito strani izvajajo funkcijska varovala (`src/app/core/guards/auth.guards.ts`):

- `authGuard`: samo prijavljeni uporabniki (`/dashboard`, `/profile`),
- `guestGuard`: samo neprijavljeni (`/login`, `/register`),
- `roleGuard('organizer', 'admin')`: ustvarjanje turnirjev,
- `roleGuard('admin')`: administracija (sicer preusmeritev na `/forbidden`).

---

## 4. Podatkovni model

Načrtovana podatkovna baza je **MySQL**. TypeScript modeli v `src/app/core/models/models.ts` ustrezajo spodnjim tabelam.

| Tabela | Glavni stolpci |
| --- | --- |
| `users` | id, username, email, password_hash, role (`user`/`organizer`/`admin`), country, bio, created_at |
| `games` | id, name, genre, description, icon, color |
| `teams` | id, name, tag, leader_id → users, created_at |
| `team_members` | id, team_id → teams, user_id → users, joined_at |
| `tournaments` | id, name, description, rules, game_id → games, organizer_id → users, start_date, max_teams, format, prize_pool, status (`open`/`live`/`finished`) |
| `registrations` | id, team_id → teams, tournament_id → tournaments, registered_at |
| `matches` | id, tournament_id → tournaments, round, slot, team1_id, team2_id, score1, score2, winner_id |

### Povezave

```text
users ──1:N── teams            (uporabnik je vodja več ekip)
users ──N:M── teams            (prek team_members)
users ──1:N── tournaments      (organizator ustvari več turnirjev)
games ──1:N── tournaments      (igra ima več turnirjev)
teams ──N:M── tournaments      (prek registrations)
tournaments ──1:N── matches    (turnir ima več tekem)
teams ──1:N── matches          (ekipa nastopa v več tekmah)
```

---

## 5. Angular komponente

Vse komponente so samostojne (*standalone*), uporabljajo signale (`signal`, `computed`, `input()`, `output()`), novo sintakso predlog (`@if`, `@for`, `@let`) in strategijo `OnPush`.

### Struktura projekta

```text
src/app/
├── core/                       # logika brez uporabniškega vmesnika
│   ├── data/mock-data.ts       # vzorčni podatki
│   ├── guards/auth.guards.ts   # varovala dostopa
│   ├── models/models.ts        # podatkovni modeli
│   ├── services/               # AuthService, UserService, TeamService,
│   │                           # GameService, TournamentService, NotificationService
│   └── utils/                  # bracket.ts (žreb), storage.ts (localStorage)
├── layout/                     # header, footer
├── shared/                     # večkratno uporabne komponente
├── pages/                      # strani aplikacije
├── admin/                      # administratorski del
├── app.config.ts
├── app.routes.ts
└── app.ts
```

### Hierarhija komponent

```text
App
├── Header
├── <router-outlet>
│   ├── Home ─────────────── TournamentCard, GameCover, StatusBadge, TeamAvatar
│   ├── Tournaments ──────── PageHeader, TournamentCard, EmptyState
│   ├── TournamentDetails ── GameCover, StatusBadge, TeamAvatar, EmptyState, Bracket
│   │   └── Bracket ──────── TeamAvatar
│   ├── TournamentForm ───── PageHeader, TournamentCard (predogled)
│   ├── Teams ────────────── PageHeader, TeamCard, EmptyState
│   ├── TeamDetails ──────── TeamAvatar, StatCard, TournamentCard, EmptyState
│   ├── Leaderboard ──────── PageHeader, TeamAvatar, EmptyState
│   ├── Dashboard ────────── PageHeader, StatCard, StatusBadge, TeamAvatar, TeamCard, TournamentCard
│   ├── Profile ──────────── PageHeader, StatCard, TeamAvatar
│   ├── Login / Register ─── AuthShell
│   ├── About / Contact ──── PageHeader
│   ├── NotFound (404 / 403)
│   └── AdminLayout ──────── PageHeader
│       ├── AdminOverview ── StatCard, StatusBadge
│       ├── ManageUsers
│       ├── ManageGames ──── GameCover
│       └── ManageTournaments ── GameCover
└── Footer
```

### Večkratno uporabne komponente (`shared/`)

| Komponenta | Selektor | Namen | Uporabljena v |
| --- | --- | --- | --- |
| PageHeader | `app-page-header` | naslov, podnaslov in gumbi strani (`ng-content`) | 10 strani |
| TournamentCard | `app-tournament-card` | kartica turnirja z zasedenostjo | Home, Tournaments, TeamDetails, Dashboard, TournamentForm |
| TeamCard | `app-team-card` | kartica ekipe | Teams, Dashboard |
| GameCover | `app-game-cover` | grafična naslovnica igre (3 velikosti) | TournamentCard, Home, TournamentDetails, admin |
| TeamAvatar | `app-team-avatar` | logotip ekipe iz oznake in barve | 7 komponent |
| StatusBadge | `app-status-badge` | stanje turnirja | TournamentCard, TournamentDetails, Dashboard, Home, admin |
| StatCard | `app-stat-card` | statistični podatek z ikono | Dashboard, Profile, TeamDetails, AdminOverview |
| EmptyState | `app-empty-state` | prikaz praznega seznama | 6 strani |
| AuthShell | `app-auth-shell` | postavitev obrazcev za prijavo in registracijo | Login, Register |

### Strani in ostale komponente

| Komponenta | Opis |
| --- | --- |
| Header | orodna vrstica, navigacija, uporabniški meni, mobilni meni |
| Footer | povezave, družbena omrežja |
| Home | glavni del s tekmo v živo, prihajajoči turnirji, igre, koraki, poziv |
| Tournaments | iskanje, filter po igri in stanju, razvrščanje |
| TournamentDetails | zavihki Pregled / Ekipe / Žreb / Upravljanje, prijava ekipe |
| Bracket | prikaz žreba po krogih in vpis rezultatov (`input()` + `output()`) |
| TournamentForm | obrazec za nov turnir z validacijo in predogledom |
| Teams / TeamDetails | seznam ekip, ustvarjanje ekipe, člani in turnirji ekipe |
| Leaderboard | stopničke za prva tri mesta in tabela razvrstitve |
| Dashboard | osebna nadzorna plošča (prilagojena vlogi) |
| Profile | podatki uporabnika in urejanje profila |
| Login / Register | obrazca z validacijo in demo računi |
| About / Contact | informacije, vloge, pogosta vprašanja, kontaktni obrazec |
| NotFound | strani 404 in 403 |
| AdminLayout, AdminOverview, ManageUsers, ManageGames, ManageTournaments | administracija |

Skupaj: **31 lastnih komponent** (+ korenska `App`).

---

## 6. Strani in usmerjanje

Vse strani se nalagajo leno (`loadComponent`). Parametri poti (`:id`) in poizvedbe (`?game=`, `?redirect=`) se vežejo neposredno na `input()` komponent (`withComponentInputBinding`).

| Pot | Stran | Dostop |
| --- | --- | --- |
| `/` | Domov | vsi |
| `/tournaments` | Turnirji | vsi |
| `/tournaments/:id` | Podrobnosti turnirja | vsi |
| `/tournaments/new` | Nov turnir | organizator, admin |
| `/teams`, `/teams/:id` | Ekipe, podrobnosti ekipe | vsi |
| `/leaderboard` | Lestvica | vsi |
| `/dashboard`, `/profile` | Moja plošča, profil | prijavljeni |
| `/login`, `/register` | Prijava, registracija | neprijavljeni |
| `/about`, `/contact` | O platformi, kontakt | vsi |
| `/admin` (+ `users`, `games`, `tournaments`) | Administracija | admin |

---

## 7. Tehnologije in knjižnice

| Tehnologija | Različica | Uporaba |
| --- | --- | --- |
| Angular | 20 | standalone komponente, signali, zoneless, Router, Reactive Forms |
| TypeScript | 5.9 | strogi način (`strict`, `strictTemplates`) |
| SCSS | | slogi komponent, globalne spremenljivke |
| Angular Material | 20 | temna tema (Material 3) |
| Font Awesome | `@fortawesome/angular-fontawesome` 3 | ikone, uvožene v TypeScript |
| Fontsource | | pisavi Inter in Space Grotesk (brez CDN) |
| Vitest | 3 | enotski testi (`ng test`) |

### Uporabljene komponente Angular Material

`MatToolbar`, `MatButton`, `MatMenu`, `MatDivider`, `MatFormField`, `MatInput`, `MatSelect`, `MatButtonToggle`, `MatTabs` (in `mat-tab-nav-bar`), `MatProgressBar`, `MatTable`, `MatTooltip`, `MatCheckbox`, `MatDatepicker`, `MatExpansionPanel`, `MatList`, `MatSnackBar`.

### Font Awesome

Ikone so uvožene v `.ts` datotekah komponent in prikazane z `<fa-icon>`:

```ts
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faTrophy } from '@fortawesome/free-solid-svg-icons';

@Component({ imports: [FaIconComponent], ... })
export class Header {
  protected readonly faTrophy = faTrophy;
}
```

```html
<fa-icon [icon]="faTrophy" />
```

Uporabljenih je več kot 40 ikon (npr. `faTrophy`, `faUsers`, `faCalendarDays`, `faSitemap`, `faCrosshairs`, `faShieldHalved`, `faDiscord`). Ikone niso vključene prek `<i class="fa ...">` ali CDN.

---

## 8. Namestitev in zagon

### Zahteve

- **Node.js 22 LTS** (priporočeno) ali Node.js 20.19+. Angular 20 ne podpira lihih različic, kot sta Node 23 ali 25, niti različic, novejših od 24.
- npm 10+

Preveri različico:

```bash
node -v
```

### Zagon

```bash
npm install
npm start
```

Aplikacija je dostopna na <http://localhost:4200>.

### Ostali ukazi

```bash
npm run build     # produkcijska izgradnja v mapo dist/
npm test          # enotski testi (Vitest)
```

### Kako je bil projekt ustvarjen

```bash
npx @angular/cli@20 new tournamentpro --style=scss --ssr=false --zoneless
cd tournamentpro
npm install @angular/material@20 @angular/cdk@20
npm install @fortawesome/angular-fontawesome@3 @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/free-brands-svg-icons
npm install @fontsource-variable/inter @fontsource-variable/space-grotesk
npx ng generate component shared/tournament-card   # komponente so bile ustvarjene z Angular CLI
```

---

## 9. Demo računi

Prijava je simulirana: sprejme e-poštni naslov obstoječega uporabnika in katerokoli geslo z vsaj 6 znaki. Na strani za prijavo so gumbi za hitro izpolnitev.

| Vloga | E-pošta | Geslo |
| --- | --- | --- |
| Uporabnik (vodja ekipe Ljubljana Lynx) | `user@tournamentpro.si` | `demo123` |
| Organizator | `organizer@tournamentpro.si` | `demo123` |
| Administrator | `admin@tournamentpro.si` | `demo123` |

Spremembe (nove ekipe, turnirji, rezultati) se shranijo v brskalnik. Začetne podatke obnoviš z gumbom **Administracija → Pregled → Ponastavi podatke**.

---

## 10. Organizacija dela

Za spremljanje nalog je uporabljena **Trello** tabla **RPS-tournamentpro** s stolpci **To Do**, **Doing** in **Done**. Vsaka kartica ima naslov, kratek opis, rok in stanje izvedbe.

🔗 **Trello tabla:** <https://trello.com/b/s4nK05fk/rps-tournamentpro>

| # | Naloga | Teden | Stanje |
| --- | --- | :-: | --- |
| 1 | Izbira ideje, opis namena in ciljne skupine | 1 | Zaključeno |
| 2 | Načrt funkcionalnosti, vlog in podatkovnega modela | 1 | Zaključeno |
| 3 | Osnutki zaslonov | 1 | Zaključeno |
| 4 | Ustvarjanje Angular projekta in README.md | 1 | Zaključeno |
| 5 | Glava, navigacija, noga in osnovna postavitev | 2 | Zaključeno |
| 6 | Osnovne strani z Angular CLI | 2 | Zaključeno |
| 7 | Obrazca za prijavo in registracijo | 3 | Zaključeno |
| 8 | Statični prikazi turnirjev, ekip in podrobnosti | 3 | Zaključeno |
| 9 | Skupne komponente (kartice, naslovi, značke) | 4 | Zaključeno |
| 10 | Odzivnost in poenotenje oblikovanja | 4 | Zaključeno |
| 11 | Namestitev Angular Material in tema | 5 | Zaključeno |
| 12 | Font Awesome ikone prek TypeScripta | 5 | Zaključeno |
| 13 | Storitve z vzorčnimi podatki in varovala | 6 | Zaključeno |
| 14 | Žreb, rezultati, lestvica, administracija | 6 | Zaključeno |
| 15 | Testiranje, posnetki zaslona, predstavitev | 6 | Zaključeno |
| 16 | Node.js REST API | nadaljevanje | Načrtovano |
| 17 | MySQL baza in povezava z API-jem | nadaljevanje | Načrtovano |
| 18 | Prava avtentikacija (JWT) | nadaljevanje | Načrtovano |

---

## 11. Tedenski dnevnik napredka

### 1. teden: Načrtovanje projekta

- **Načrtovano:** ideja, namen, ciljna skupina, funkcionalnosti, vloge, podatkovni model, osnutki zaslonov, seznam komponent, Trello tabla, začetni projekt.
- **Izdelano:** projektna dokumentacija (*TournamentPro – načrtovanje projekta*), ER-diagram s 7 tabelami, osnutki 7 glavnih zaslonov, Trello tabla, Angular 20 projekt in prvi README.
- **Težave:** odločitev, ali je »vodja ekipe« ločena vloga. Odločil sem se, da je to pravica znotraj ekipe.
- **Sledi:** izdelava osnovnih komponent.

### 2. teden: Osnovna struktura s komponentami

- **Načrtovano:** komponente z Angular CLI, glava, navigacija, noga, osnovne strani, statična vsebina brez `@if`/`@for`.
- **Izdelano:** komponente `Header`, `HeaderNav`, `HeaderBtn`, `Main`, `Footer` in strani Home, Tournaments, TournamentDetails, Teams, Dashboard, Profile, Login, Register ter admin strani. Usmerjanje z Angular Routerjem.
- **Težave:** pravilna vključitev komponent s selektorji in uvoz v `imports`.
- **Sledi:** obrazci in vsebina zaslonov.

### 3. teden: Razširitev uporabniškega vmesnika

- **Načrtovano:** obrazci, statični seznami, kartice, podrobnosti, tipografija in barve.
- **Izdelano:** obrazca za prijavo in registracijo, kartice turnirjev, prikaz podrobnosti turnirja, tabela v administraciji.
- **Težave:** veliko ponavljajoče se HTML kode pri karticah.
- **Sledi:** izločanje skupnih komponent.

### 4. teden: Dodelava komponent in oblikovanja

- **Načrtovano:** odprava podvajanja, skupne komponente, odzivnost.
- **Izdelano:** skupne komponente `TournamentCard`, `PageHeader`, `StatusBadge`, `StatCard`, `EmptyState`, `TeamAvatar`, `GameCover`, `TeamCard`, `AuthShell`. Struktura je preurejena v mape `core`, `layout`, `shared`, `pages` in `admin` (glava in noga sta združeni v manj komponent). Vizualni slog je prenovljen v temno gaming temo, kot je bilo predvideno v načrtu.
- **Težave:** kolizija CSS razredov med starševsko in otroško komponento (razred `card`); rešeno z atributom `data-size` in CSS spremenljivkami.
- **Sledi:** Angular Material in Font Awesome.

### 5. teden: Angular Material in Font Awesome

- **Načrtovano:** vsaj 4 vrste Material komponent, vsaj 5 Font Awesome ikon prek TypeScripta.
- **Izdelano:** Material 3 tema (vijolična in cian, temni način) in 17 vrst Material komponent. Font Awesome ikone (solid in brands) so uvožene v komponente in prikazane z `<fa-icon>`.
- **Težave:** `@fortawesome/angular-fontawesome` 3.1 ne obstaja; za Angular 20 je pravilna različica 3.0. Vitest 5 ni združljiv z Angular 20, zato je uporabljen Vitest 3.
- **Sledi:** povezovanje prikazov s podatki in zaključek.

### 6. teden: Zaključek, preverjanje in oddaja

- **Načrtovano:** preverjanje izgradnje, odprava napak, mobilni prikaz, README, predstavitev.
- **Izdelano:** storitve s signali in vzorčnimi podatki, simulirana prijava z vlogami in varovali, ustvarjanje ekip in turnirjev, prijave ekip, samodejni žreb, vpis rezultatov, lestvica, administracija ter strani O platformi, Kontakt in 404. Dodani so enotski testi za logiko žreba, posnetki zaslona in dopolnjen README.
- **Težave:** vnos datuma v slovenski obliki (`20. 1. 2027`) privzeti adapter ne prepozna, zato se datum izbere s koledarjem. Pisave iz Google Fonts so nadomeščene z lokalnimi paketi Fontsource.
- **Sledi:** razvoj zalednega dela (glej spodaj).

---

## 12. Neimplementirano in nadaljnji razvoj

V tej fazi **niso** implementirani:

- Node.js strežnik in REST API,
- MySQL podatkovna baza (podatki so v `localStorage`),
- prava avtentikacija in zgoščevanje gesel (prijava je simulirana),
- avtorizacija na strežniku (varovala delujejo samo v brskalniku),
- vabila v ekipo, nalaganje logotipov, dvojni izločilni sistem (format je mogoče izbrati, žreb pa je zaenkrat enojni), obvestila po e-pošti.

### Načrt nadaljnjega razvoja

1. **Zaledni del:** Node.js + Express, REST API, npr.:
   - `POST /api/auth/register`, `POST /api/auth/login`
   - `GET/POST /api/tournaments`, `PATCH /api/tournaments/:id`
   - `POST /api/tournaments/:id/registrations`, `POST /api/tournaments/:id/bracket`
   - `PATCH /api/matches/:id`, `GET/POST /api/teams`, `GET/POST /api/games`
2. **Podatkovna baza:** MySQL shema po modelu iz poglavja 4, tuji ključi in omejitve.
3. **Avtentikacija:** zgoščevanje gesel (bcrypt), JWT žeton, `HttpInterceptor` v Angularju.
4. **Povezava čelnega dela:** storitve v `core/services` zamenjajo `localStorage` s klici `HttpClient`. Komponente ostanejo nespremenjene, ker podatke dobijo prek storitev.
5. **Dodatno:** vabila v ekipo, logotipi ekip, dvojni izločilni sistem, obvestila v realnem času (WebSocket).

---

## Osnutki zaslonov

Žičnati osnutki (wireframes) glavnih zaslonov so v mapi [`docs/mockups`](docs/mockups) (tudi kot PDF: `TournamentPro_osnutki_zaslonov.pdf`).

| | |
| --- | --- |
| ![Osnutek – domov](docs/mockups/01-domov.png) | ![Osnutek – podrobnosti turnirja](docs/mockups/03-podrobnosti-turnirja.png) |

## Posnetki zaslona

| | |
| --- | --- |
| ![Turnirji](docs/screenshots/tournaments.png) | ![Podrobnosti turnirja](docs/screenshots/tournament-bracket.png) |
| ![Nadzorna plošča](docs/screenshots/dashboard.png) | ![Lestvica](docs/screenshots/leaderboard.png) |
| ![Administracija](docs/screenshots/admin.png) | ![Mobilni prikaz](docs/screenshots/mobile-home.png) |
