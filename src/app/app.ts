import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ProductList } from './product-list/product-list';
import { TopBar } from './top-bar/top-bar';

@Component({
  selector: 'app-root',
  imports: [TopBar, ProductList],
  template: `
    <app-top-bar />
    <main class="page">
      <app-product-list />
    </main>
  `,
  styles: `
    .page {
      max-width: 72rem;
      margin: 0 auto;
      padding: 1rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
