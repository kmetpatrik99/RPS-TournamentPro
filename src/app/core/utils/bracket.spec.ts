import { createBracket, reportResult, roundName } from './bracket';

describe('bracket', () => {
  it('ustvari pravilno število krogov in tekem', () => {
    const matches = createBracket(1, [1, 2, 3, 4, 5, 6, 7, 8], 1);
    expect(matches.length).toBe(7);
    expect(Math.max(...matches.map((m) => m.round))).toBe(3);
  });

  it('ekipe s prostim krogom samodejno napredujejo', () => {
    const matches = createBracket(1, [1, 2, 3], 1);
    const final = matches.find((m) => m.round === 2)!;
    expect(final.team1Id).toBe(1);
  });

  it('zmagovalec napreduje v naslednji krog', () => {
    let matches = createBracket(1, [1, 2, 3, 4], 1);
    matches = reportResult(matches, matches[0].id, 2, 1);
    expect(matches[0].winnerId).toBe(matches[0].team1Id);
    expect(matches.find((m) => m.round === 2)!.team1Id).toBe(matches[0].team1Id);
  });

  it('neodločen rezultat ni dovoljen', () => {
    const matches = createBracket(1, [1, 2], 1);
    expect(reportResult(matches, matches[0].id, 1, 1)[0].winnerId).toBeNull();
  });

  it('poimenuje zadnje kroge', () => {
    expect(roundName(3, 3)).toBe('Finale');
    expect(roundName(2, 3)).toBe('Polfinale');
  });
});
