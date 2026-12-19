import { TestBed } from '@angular/core/testing';

import { ShopService } from '../shop.service';
import { ProductList } from './product-list';

describe('ProductList', () => {
  async function setup() {
    const fixture = TestBed.createComponent(ProductList);
    await fixture.whenStable();
    const shop = TestBed.inject(ShopService);
    const element = fixture.nativeElement as HTMLElement;
    const products = () => Array.from(element.querySelectorAll<HTMLElement>('.product'));
    return { fixture, shop, element, products };
  }

  it('shows each item name with its spell, linked to D&D Beyond', async () => {
    const { shop, products } = await setup();
    const cards = products();
    expect(cards.length).toBe(shop.items().length);
    cards.forEach((card, i) => {
      const item = shop.items()[i];
      const link = card.querySelector<HTMLAnchorElement>('.product__name a')!;
      expect(link.textContent?.trim()).toBe(`${item.name} of ${item.spell.name}`);
      expect(link.href).toBe(item.spellUrl);
      expect(link.rel).toContain('noopener');
    });
  });

  it('tags the level, save DC and attack roll that each item has', async () => {
    const { shop, products } = await setup();
    products().forEach((card, i) => {
      const item = shop.items()[i];
      const tags = Array.from(card.querySelectorAll('.tag')).map((tag) =>
        tag.textContent?.replace(/\s+/g, ' ').trim(),
      );
      const levelTag = item.spell.level === 0 ? 'Cantrip' : `Level ${item.spell.level}`;
      expect(tags[0]).toBe(levelTag);
      expect(tags.includes(`Save DC ${item.saveDc}`)).toBe(item.saveDc !== null);
      expect(tags.some((tag) => tag?.includes('Attack roll'))).toBe(item.spell.attackRoll);
    });
  });

  it('reshuffles only the clicked item', async () => {
    const { fixture, shop, products } = await setup();
    const before = shop.items();
    products()[3].querySelector('button')!.click();
    await fixture.whenStable();
    const after = shop.items();
    expect(after[3].id).not.toBe(before[3].id);
    expect(after[0]).toBe(before[0]);
    const link = products()[3].querySelector('.product__name a')!;
    expect(link.textContent?.trim()).toBe(`${after[3].name} of ${after[3].spell.name}`);
  });

  it('disables Re-Shuffle while the level range is invalid', async () => {
    const { fixture, shop, products } = await setup();
    shop.minLevel.set(8);
    shop.maxLevel.set(1);
    await fixture.whenStable();
    for (const card of products()) {
      expect(card.querySelector('button')!.disabled).toBe(true);
    }
  });
});
