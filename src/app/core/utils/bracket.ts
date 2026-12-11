import { Match } from '../models/models';

/** Ustvari tekme izločilnega sistema. Manjkajoča mesta se zapolnijo s prostimi krogi (bye). */
export function createBracket(tournamentId: number, teamIds: number[], firstId: number): Match[] {
  const size = Math.max(2, 2 ** Math.ceil(Math.log2(Math.max(teamIds.length, 2))));
  const rounds = Math.log2(size);
  const seeded: (number | null)[] = [...teamIds, ...Array(size - teamIds.length).fill(null)];
  const matches: Match[] = [];
  let id = firstId;

  for (let round = 1; round <= rounds; round++) {
    const count = size / 2 ** round;
    for (let slot = 0; slot < count; slot++) {
      matches.push({
        id: id++,
        tournamentId,
        round,
        slot,
        team1Id: round === 1 ? seeded[slot * 2] : null,
        team2Id: round === 1 ? seeded[size - 1 - slot * 2] : null,
        score1: null,
        score2: null,
        winnerId: null,
      });
    }
  }

  // Ekipe s prostim krogom samodejno napredujejo.
  return matches
    .filter((m) => m.round === 1 && (m.team1Id === null) !== (m.team2Id === null))
    .reduce((all, m) => advance(all, { ...m, winnerId: m.team1Id ?? m.team2Id }), matches);
}

/** Zapiše rezultat tekme in zmagovalca prestavi v naslednji krog. */
export function reportResult(
  matches: Match[],
  matchId: number,
  score1: number,
  score2: number,
): Match[] {
  const match = matches.find((m) => m.id === matchId);
  if (!match || match.team1Id === null || match.team2Id === null || score1 === score2) {
    return matches;
  }
  const winnerId = score1 > score2 ? match.team1Id : match.team2Id;
  return advance(matches, { ...match, score1, score2, winnerId });
}

function advance(matches: Match[], updated: Match): Match[] {
  const nextSlot = Math.floor(updated.slot / 2);
  const isFirst = updated.slot % 2 === 0;

  return matches.map((m) => {
    if (m.id === updated.id) {
      return updated;
    }
    if (
      m.tournamentId === updated.tournamentId &&
      m.round === updated.round + 1 &&
      m.slot === nextSlot
    ) {
      return isFirst ? { ...m, team1Id: updated.winnerId } : { ...m, team2Id: updated.winnerId };
    }
    return m;
  });
}

export function roundName(round: number, totalRounds: number): string {
  const fromEnd = totalRounds - round;
  if (fromEnd === 0) return 'Finale';
  if (fromEnd === 1) return 'Polfinale';
  if (fromEnd === 2) return 'Četrtfinale';
  return `${round}. krog`;
}
