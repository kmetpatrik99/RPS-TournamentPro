import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Team } from '../../core/models/models';

/** Logotip ekipe, sestavljen iz oznake (tag) in barve, izpeljane iz ID-ja ekipe. */
@Component({
  selector: 'app-team-avatar',
  template: '{{ team()?.tag ?? "?" }}',
  styleUrl: './team-avatar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'size()',
    '[style.--hue]': 'hue()',
    '[attr.title]': 'team()?.name',
  },
})
export class TeamAvatar {
  readonly team = input<Team | undefined>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  protected readonly hue = computed(() => ((this.team()?.id ?? 0) * 67 + 250) % 360);
}
