import { TestBed } from '@angular/core/testing';

import { ITEMS_PER_SHOP, ShopService } from './shop.service';

describe('ShopService', () => {
  let shop: ShopService;

  beforeEach(() => {
    shop = TestBed.inject(ShopService);
  });

  it('opens with a full shop and a greeting', () => {
    expect(shop.items().length).toBe(ITEMS_PER_SHOP);
    expect(shop.greeting()).not.toBe('');
  });

  it('only stocks spells inside the chosen level range', () => {
    shop.minLevel.set(3);
    shop.maxLevel.set(4);
    shop.openShop();
    for (const item of shop.items()) {
      expect(item.spell.level).toBeGreaterThanOrEqual(3);
      expect(item.spell.level).toBeLessThanOrEqual(4);
    }
  });

  it('replaces only the reshuffled item', () => {
    const before = shop.items();
    shop.reshuffle(2);
    const after = shop.items();
    expect(after[2].id).not.toBe(before[2].id);
    expect(after.filter((item, i) => i !== 2)).toEqual(before.filter((item, i) => i !== 2));
  });

  it('does nothing while the level range is invalid', () => {
    const before = shop.items();
    shop.minLevel.set(5);
    shop.maxLevel.set(2);
    expect(shop.isLevelRangeValid()).toBe(false);
    shop.openShop();
    shop.reshuffle(0);
    expect(shop.items()).toBe(before);
  });
});
