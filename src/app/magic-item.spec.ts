import { saveDcForLevel, spellUrl } from './magic-item';

describe('spellUrl', () => {
  it('builds a lowercase, hyphenated D&D Beyond link', () => {
    expect(spellUrl('Acid Splash')).toBe('https://www.dndbeyond.com/spells/acid-splash');
  });

  it('drops apostrophes and turns slashes into hyphens', () => {
    expect(spellUrl("Bigby's Hand")).toBe('https://www.dndbeyond.com/spells/bigbys-hand');
    expect(spellUrl('Antipathy/Sympathy')).toBe(
      'https://www.dndbeyond.com/spells/antipathy-sympathy',
    );
  });
});

describe('saveDcForLevel', () => {
  it('follows the spell scroll table', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(saveDcForLevel)).toEqual([
      13, 13, 13, 15, 15, 17, 17, 18, 18, 19,
    ]);
  });
});
