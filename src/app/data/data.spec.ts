import { ITEM_ADJECTIVES, ITEM_TYPES } from './item-names';
import { SHOP_GREETINGS, SHOP_OWNER_STAT_BLOCKS } from './shop-owner';
import { SPELLS } from './spells';

function duplicates(values: readonly string[]): string[] {
  return values.filter((value, i) => values.indexOf(value) !== i);
}

describe('SPELLS', () => {
  it('has unique names', () => {
    expect(duplicates(SPELLS.map((spell) => spell.name))).toEqual([]);
  });

  it('only uses spell levels 0 to 9', () => {
    for (const spell of SPELLS) {
      expect(Number.isInteger(spell.level), spell.name).toBe(true);
      expect(spell.level, spell.name).toBeGreaterThanOrEqual(0);
      expect(spell.level, spell.name).toBeLessThanOrEqual(9);
    }
  });

  it('has at least one spell at every level, so any level range can be stocked', () => {
    for (let level = 0; level <= 9; level++) {
      expect(
        SPELLS.some((spell) => spell.level === level),
        `level ${level}`,
      ).toBe(true);
    }
  });

  it('uses true or false for every spell flag', () => {
    for (const spell of SPELLS) {
      expect(typeof spell.castHigher, spell.name).toBe('boolean');
      expect(typeof spell.savingThrow, spell.name).toBe('boolean');
      expect(typeof spell.attackRoll, spell.name).toBe('boolean');
    }
  });

  it('cites a Player’s Handbook page for every spell', () => {
    for (const spell of SPELLS) {
      expect(Number.isInteger(spell.page), spell.name).toBe(true);
      expect(spell.page, spell.name).toBeGreaterThan(0);
    }
  });

  it('has trimmed, non-empty names', () => {
    for (const spell of SPELLS) {
      expect(spell.name.trim()).toBe(spell.name);
      expect(spell.name).not.toBe('');
    }
  });
});

describe('item names', () => {
  it('has unique, trimmed, non-empty adjectives and item types', () => {
    for (const list of [ITEM_ADJECTIVES, ITEM_TYPES]) {
      expect(list.length).toBeGreaterThan(0);
      expect(duplicates(list)).toEqual([]);
      for (const word of list) {
        expect(word.trim()).toBe(word);
        expect(word).not.toBe('');
      }
    }
  });
});

describe('shop owner', () => {
  it('has non-empty greetings', () => {
    expect(SHOP_GREETINGS.length).toBeGreaterThan(0);
    for (const greeting of SHOP_GREETINGS) {
      expect(greeting.trim()).not.toBe('');
    }
  });

  it('links every stat block to its D&D Beyond monster page', () => {
    expect(SHOP_OWNER_STAT_BLOCKS.length).toBeGreaterThan(0);
    expect(duplicates(SHOP_OWNER_STAT_BLOCKS.map((block) => block.name))).toEqual([]);
    for (const block of SHOP_OWNER_STAT_BLOCKS) {
      expect(block.url).toBe(
        `https://www.dndbeyond.com/monsters/${block.name.toLowerCase().replace(/ /g, '-')}`,
      );
      expect(block.challengeRating).toMatch(/^(\d+|1\/[248])$/);
    }
  });
});
