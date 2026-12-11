import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Naslovni del strani. Gumbi za dejanja se vstavijo prek <ng-content>. */
@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeader {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly subtitle = input('');
}
