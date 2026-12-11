import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBullseye,
  faCarSide,
  faCrosshairs,
  faDragon,
  faFutbol,
  faGamepad,
  faParachuteBox,
  IconDefinition,
} from '@fortawesome/free-solid-svg-icons';

import { Game, GameIcon } from '../../core/models/models';

export const GAME_ICONS: Record<GameIcon, IconDefinition> = {
  crosshairs: faCrosshairs,
  bullseye: faBullseye,
  parachute: faParachuteBox,
  dragon: faDragon,
  car: faCarSide,
  football: faFutbol,
  gamepad: faGamepad,
};

/** Grafična naslovnica igre: barvni prelivi in ikona igre. */
@Component({
  selector: 'app-game-cover',
  imports: [FaIconComponent],
  templateUrl: './game-cover.html',
  styleUrl: './game-cover.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--game-color]': 'color()',
    '[attr.data-size]': 'size()',
  },
})
export class GameCover {
  readonly game = input<Game | undefined>();
  readonly size = input<'card' | 'tile' | 'icon'>('card');
  readonly showName = input(true);

  protected readonly color = computed(() => this.game()?.color ?? '#8b5cf6');
  protected readonly icon = computed(() => GAME_ICONS[this.game()?.icon ?? 'gamepad'] ?? faGamepad);
}
