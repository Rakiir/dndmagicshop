import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ShopService } from '../shop.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList {
  protected readonly shop = inject(ShopService);
}
