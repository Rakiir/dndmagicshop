import { TestBed } from '@angular/core/testing';

import { ShopService } from '../shop.service';
import { TopBar } from './top-bar';

describe('TopBar', () => {
  async function setup() {
    const fixture = TestBed.createComponent(TopBar);
    await fixture.whenStable();
    const shop = TestBed.inject(ShopService);
    const element = fixture.nativeElement as HTMLElement;
    const [minSelect, maxSelect] = Array.from(element.querySelectorAll('select'));
    const openButton = element.querySelector<HTMLButtonElement>('button')!;
    return { fixture, shop, element, minSelect, maxSelect, openButton };
  }

  it('shows the greeting and links Roll Initiative to the stat block', async () => {
    const { shop, element } = await setup();
    expect(element.querySelector('.top-bar__greeting')?.textContent).toContain(shop.greeting());
    const link = element.querySelector<HTMLAnchorElement>('a.button--danger')!;
    expect(link.href).toBe(shop.statBlock().url);
    expect(link.target).toBe('_blank');
  });

  it('offers Cantrip and levels 1 to 9 in both selects', async () => {
    const { minSelect, maxSelect } = await setup();
    for (const select of [minSelect, maxSelect]) {
      const labels = Array.from(select.options).map((option) => option.textContent?.trim());
      expect(labels).toEqual(['Cantrip', '1', '2', '3', '4', '5', '6', '7', '8', '9']);
    }
    expect(minSelect.value).toBe('0');
    expect(maxSelect.value).toBe('9');
  });

  it('updates the shop level range when a select changes', async () => {
    const { shop, minSelect, maxSelect } = await setup();
    minSelect.value = '2';
    minSelect.dispatchEvent(new Event('change'));
    maxSelect.value = '6';
    maxSelect.dispatchEvent(new Event('change'));
    expect(shop.minLevel()).toBe(2);
    expect(shop.maxLevel()).toBe(6);
  });

  it('shows an error and disables Open Shop when min is above max', async () => {
    const { fixture, element, minSelect, maxSelect, openButton } = await setup();
    expect(element.querySelector('[role="alert"]')).toBeNull();
    expect(openButton.disabled).toBe(false);

    maxSelect.value = '1';
    maxSelect.dispatchEvent(new Event('change'));
    minSelect.value = '5';
    minSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(element.querySelector('[role="alert"]')?.textContent).toContain(
      "minimum spell level can't be higher",
    );
    expect(openButton.disabled).toBe(true);
  });

  it('restocks the shop when Open Shop is clicked', async () => {
    const { shop, openButton } = await setup();
    const before = shop.items();
    openButton.click();
    expect(shop.items()).not.toBe(before);
  });
});
