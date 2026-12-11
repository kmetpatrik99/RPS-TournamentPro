import { Game, Match, Registration, Team, Tournament, User } from '../models/models';
import { createBracket, reportResult } from '../utils/bracket';

/**
 * Vzorčni podatki. V nadaljnjem razvoju jih bo nadomestil REST API (Node.js + MySQL).
 */

export const DEMO_ACCOUNTS = [
  { label: 'Uporabnik', email: 'user@tournamentpro.si' },
  { label: 'Organizator', email: 'organizer@tournamentpro.si' },
  { label: 'Administrator', email: 'admin@tournamentpro.si' },
];

export const USERS: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@tournamentpro.si',
    role: 'admin',
    country: 'Slovenija',
    bio: 'Skrbnik platforme TournamentPro.',
    createdAt: '2026-09-01',
  },
  {
    id: 2,
    username: 'nina.org',
    email: 'organizer@tournamentpro.si',
    role: 'organizer',
    country: 'Slovenija',
    bio: 'Organiziram tedenske CS2 in Valorant turnirje.',
    createdAt: '2026-09-04',
  },
  {
    id: 3,
    username: 'zan_player',
    email: 'user@tournamentpro.si',
    role: 'user',
    country: 'Slovenija',
    bio: 'Entry fragger in kapetan ekipe Ljubljana Lynx.',
    createdAt: '2026-09-12',
  },
  {
    id: 4,
    username: 'luka.gg',
    email: 'luka@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-09-15',
  },
  {
    id: 5,
    username: 'maja_aim',
    email: 'maja@example.com',
    role: 'user',
    country: 'Hrvaška',
    bio: '',
    createdAt: '2026-09-18',
  },
  {
    id: 6,
    username: 'tilen',
    email: 'tilen@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-09-20',
  },
  {
    id: 7,
    username: 'eva.fx',
    email: 'eva@example.com',
    role: 'user',
    country: 'Avstrija',
    bio: '',
    createdAt: '2026-09-22',
  },
  {
    id: 8,
    username: 'rok_sniper',
    email: 'rok@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-09-25',
  },
  {
    id: 9,
    username: 'ana.k',
    email: 'ana@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-09-28',
  },
  {
    id: 10,
    username: 'jan_drv',
    email: 'jan@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-10-01',
  },
  {
    id: 11,
    username: 'sara.png',
    email: 'sara@example.com',
    role: 'user',
    country: 'Italija',
    bio: '',
    createdAt: '2026-10-03',
  },
  {
    id: 12,
    username: 'miha99',
    email: 'miha@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-10-06',
  },
  {
    id: 13,
    username: 'klemen',
    email: 'klemen@example.com',
    role: 'organizer',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-10-08',
  },
  {
    id: 14,
    username: 'lara.exe',
    email: 'lara@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-10-11',
  },
  {
    id: 15,
    username: 'nejc_k',
    email: 'nejc@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-10-14',
  },
  {
    id: 16,
    username: 'tim.vp',
    email: 'tim@example.com',
    role: 'user',
    country: 'Slovenija',
    bio: '',
    createdAt: '2026-10-17',
  },
];

export const GAMES: Game[] = [
  {
    id: 1,
    name: 'Counter-Strike 2',
    genre: 'Taktični FPS',
    description: 'Taktična strelska igra 5 na 5.',
    icon: 'crosshairs',
    color: '#f59e0b',
  },
  {
    id: 2,
    name: 'Valorant',
    genre: 'Taktični FPS',
    description: 'Strelska igra z agenti in posebnimi sposobnostmi.',
    icon: 'bullseye',
    color: '#ff4d5e',
  },
  {
    id: 3,
    name: 'Fortnite',
    genre: 'Battle royale',
    description: 'Gradnja, preživetje in boj do zadnje ekipe.',
    icon: 'parachute',
    color: '#a78bfa',
  },
  {
    id: 4,
    name: 'League of Legends',
    genre: 'MOBA',
    description: 'Strateška bitka dveh ekip po pet igralcev.',
    icon: 'dragon',
    color: '#38bdf8',
  },
  {
    id: 5,
    name: 'Rocket League',
    genre: 'Športna arkada',
    description: 'Nogomet z raketnimi avtomobili.',
    icon: 'car',
    color: '#60a5fa',
  },
  {
    id: 6,
    name: 'EA Sports FC',
    genre: 'Športna simulacija',
    description: 'Nogometna simulacija za posameznike in ekipe.',
    icon: 'football',
    color: '#34d399',
  },
];

export const TEAMS: Team[] = [
  {
    id: 1,
    name: 'Ljubljana Lynx',
    tag: 'LYX',
    leaderId: 3,
    memberIds: [3, 4, 5, 6],
    createdAt: '2026-09-14',
  },
  {
    id: 2,
    name: 'Alpine Aces',
    tag: 'ACE',
    leaderId: 7,
    memberIds: [7, 8, 9],
    createdAt: '2026-09-23',
  },
  {
    id: 3,
    name: 'Drava Dragons',
    tag: 'DRG',
    leaderId: 10,
    memberIds: [10, 11, 12],
    createdAt: '2026-10-02',
  },
  {
    id: 4,
    name: 'Nova Pulse',
    tag: 'NVP',
    leaderId: 13,
    memberIds: [13, 14],
    createdAt: '2026-10-09',
  },
  {
    id: 5,
    name: 'Kranj Kings',
    tag: 'KRK',
    leaderId: 15,
    memberIds: [15, 16],
    createdAt: '2026-10-15',
  },
  {
    id: 6,
    name: 'Night Owls',
    tag: 'OWL',
    leaderId: 5,
    memberIds: [5, 8, 11],
    createdAt: '2026-10-18',
  },
  {
    id: 7,
    name: 'Pixel Storm',
    tag: 'PXS',
    leaderId: 6,
    memberIds: [6, 9, 12, 14],
    createdAt: '2026-10-21',
  },
  {
    id: 8,
    name: 'Velenje Vipers',
    tag: 'VIP',
    leaderId: 16,
    memberIds: [16, 13, 4],
    createdAt: '2026-10-24',
  },
];

const DEFAULT_RULES = [
  'Vsaka ekipa mora biti prijavljena najkasneje 24 ur pred začetkom turnirja.',
  'Vodja ekipe ob začetku tekme potrdi prisotnost vseh igralcev.',
  'Zamuda več kot 15 minut pomeni predajo tekme.',
  'Prepovedana je uporaba goljufivih programov in izkoriščanje napak v igri.',
  'Rezultat tekme potrdi organizator turnirja.',
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: 1,
    name: 'Friday Night Cup',
    description:
      'Tedenski CS2 turnir za ekipe vseh nivojev. Hitre tekme, odlično vzdušje in prenos finala v živo.',
    rules: DEFAULT_RULES,
    gameId: 1,
    organizerId: 2,
    startDate: '2026-12-18T19:00',
    maxTeams: 8,
    format: 'single-elimination',
    prizePool: '300 €',
    status: 'open',
  },
  {
    id: 2,
    name: 'Valorant Community Clash',
    description: 'Skupnostni Valorant turnir, kjer se merijo nove in izkušene ekipe iz regije.',
    rules: DEFAULT_RULES,
    gameId: 2,
    organizerId: 2,
    startDate: '2026-12-20T17:00',
    maxTeams: 8,
    format: 'single-elimination',
    prizePool: '250 €',
    status: 'open',
  },
  {
    id: 3,
    name: 'Winter Showdown',
    description: 'Zimski CS2 turnir z osmimi najboljšimi ekipami jesenske sezone.',
    rules: DEFAULT_RULES,
    gameId: 1,
    organizerId: 2,
    startDate: '2026-12-06T18:00',
    maxTeams: 8,
    format: 'single-elimination',
    prizePool: '500 €',
    status: 'live',
  },
  {
    id: 4,
    name: 'Rocket Rumble',
    description: 'Kratek in dinamičen Rocket League turnir v formatu 3 na 3.',
    rules: DEFAULT_RULES,
    gameId: 5,
    organizerId: 13,
    startDate: '2026-11-22T16:00',
    maxTeams: 4,
    format: 'single-elimination',
    prizePool: '100 €',
    status: 'finished',
  },
  {
    id: 5,
    name: 'Build & Battle',
    description: 'Fortnite turnir za dvojice z vrhunskim finalom v živo.',
    rules: DEFAULT_RULES,
    gameId: 3,
    organizerId: 13,
    startDate: '2027-01-10T18:00',
    maxTeams: 16,
    format: 'single-elimination',
    prizePool: '400 €',
    status: 'open',
  },
  {
    id: 6,
    name: 'Rift Rivals',
    description: 'League of Legends turnir, ki je zaključil jesensko sezono.',
    rules: DEFAULT_RULES,
    gameId: 4,
    organizerId: 2,
    startDate: '2026-11-08T15:00',
    maxTeams: 8,
    format: 'single-elimination',
    prizePool: '350 €',
    status: 'finished',
  },
  {
    id: 7,
    name: 'FC Masters',
    description: 'Ekipni EA Sports FC turnir s skupnim seštevkom golov.',
    rules: DEFAULT_RULES,
    gameId: 6,
    organizerId: 13,
    startDate: '2027-01-17T14:00',
    maxTeams: 16,
    format: 'double-elimination',
    prizePool: '200 €',
    status: 'open',
  },
];

const REGISTERED: Record<number, number[]> = {
  1: [2, 3, 4],
  2: [1, 5, 6, 7],
  3: [1, 2, 3, 4, 5, 6, 7, 8],
  4: [2, 4, 5, 8],
  5: [3, 6],
  6: [1, 3, 7, 2, 8, 4, 6, 5],
  7: [7, 8, 2],
};

export const REGISTRATIONS: Registration[] = Object.entries(REGISTERED)
  .flatMap(([tournamentId, teamIds]) =>
    teamIds.map((teamId) => ({
      id: 0,
      teamId,
      tournamentId: Number(tournamentId),
      registeredAt: '2026-11-01',
    })),
  )
  .map((registration, index) => ({ ...registration, id: index + 1 }));

/** Rezultati odigranih tekem po vrstnem redu tekem v žrebu. */
const RESULTS: Record<number, [number, number][]> = {
  3: [
    [13, 9],
    [11, 13],
    [13, 7],
    [16, 14],
    [13, 10],
  ],
  4: [
    [3, 1],
    [2, 4],
    [1, 3],
  ],
  6: [
    [1, 0],
    [0, 1],
    [1, 0],
    [1, 0],
    [1, 0],
    [0, 1],
    [1, 0],
  ],
};

function seedMatches(): Match[] {
  let matches: Match[] = [];
  for (const id of Object.keys(RESULTS).map(Number)) {
    let bracket = createBracket(id, REGISTERED[id], matches.length + 1);
    bracket.slice(0, RESULTS[id].length).forEach((match, index) => {
      const [score1, score2] = RESULTS[id][index];
      bracket = reportResult(bracket, match.id, score1, score2);
    });
    matches = [...matches, ...bracket];
  }
  return matches;
}

export const MATCHES: Match[] = seedMatches();
