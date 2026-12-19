import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { MAX_SPELL_LEVEL, MIN_SPELL_LEVEL, ShopService } from '../shop.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  protected readonly shop = inject(ShopService);
  protected readonly levels = Array.from(
    { length: MAX_SPELL_LEVEL - MIN_SPELL_LEVEL + 1 },
    (_, i) => MIN_SPELL_LEVEL + i,
  );

  protected onMinLevelChange(event: Event): void {
    this.shop.minLevel.set(Number((event.target as HTMLSelectElement).value));
  }

  protected onMaxLevelChange(event: Event): void {
    this.shop.maxLevel.set(Number((event.target as HTMLSelectElement).value));
  }
}
