import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCheck, faCrown } from '@fortawesome/free-solid-svg-icons';

import { Match } from '../../../core/models/models';
import { TeamService } from '../../../core/services/team.service';
import { roundName } from '../../../core/utils/bracket';
import { TeamAvatar } from '../../../shared/team-avatar/team-avatar';

export interface MatchResult {
  matchId: number;
  score1: number;
  score2: number;
}

/** Prikaz turnirskega žreba po krogih. Organizator lahko neposredno vpisuje rezultate. */
@Component({
  selector: 'app-bracket',
  imports: [MatButtonModule, FaIconComponent, TeamAvatar],
  templateUrl: './bracket.html',
  styleUrl: './bracket.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bracket {
  protected readonly teams = inject(TeamService);

  readonly matches = input.required<Match[]>();
  readonly editable = input(false);
  readonly report = output<MatchResult>();

  protected readonly rounds = computed(() => {
    const total = Math.max(0, ...this.matches().map((m) => m.round));
    return Array.from({ length: total }, (_, i) => ({
      name: roundName(i + 1, total),
      matches: this.matches()
        .filter((m) => m.round === i + 1)
        .sort((a, b) => a.slot - b.slot),
    }));
  });

  protected readonly icons = { faCheck, faCrown };

  protected isBye(match: Match): boolean {
    return match.round === 1 && (match.team1Id === null || match.team2Id === null);
  }

  protected canReport(match: Match): boolean {
    return (
      this.editable() && match.winnerId === null && match.team1Id !== null && match.team2Id !== null
    );
  }

  protected submit(match: Match, score1: string, score2: string): void {
    const s1 = Number(score1);
    const s2 = Number(score2);
    if (score1 !== '' && score2 !== '' && s1 !== s2 && s1 >= 0 && s2 >= 0) {
      this.report.emit({ matchId: match.id, score1: s1, score2: s2 });
    }
  }
}
