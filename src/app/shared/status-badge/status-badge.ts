import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { STATUS_LABELS, TournamentStatus } from '../../core/models/models';

@Component({
  selector: 'app-status-badge',
  template: '{{ label() }}',
  styleUrl: './status-badge.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'status()' },
})
export class StatusBadge {
  readonly status = input.required<TournamentStatus>();
  protected readonly label = computed(() => STATUS_LABELS[this.status()]);
}
