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

describe('spellUrl edge cases', () => {
  it('collapses runs of punctuation and spaces into one hyphen', () => {
    expect(spellUrl('Tasha’s  Hideous -- Laughter')).toBe(
      'https://www.dndbeyond.com/spells/tasha-s-hideous-laughter',
    );
  });

  it('trims leading and trailing separators', () => {
    expect(spellUrl('  Fireball! ')).toBe('https://www.dndbeyond.com/spells/fireball');
  });

  it('keeps digits', () => {
    expect(spellUrl('Spell 9')).toBe('https://www.dndbeyond.com/spells/spell-9');
  });
});

describe('saveDcForLevel boundaries', () => {
  it('changes DC exactly at levels 3, 5, 7 and 9', () => {
    expect(saveDcForLevel(2)).toBe(13);
    expect(saveDcForLevel(3)).toBe(15);
    expect(saveDcForLevel(4)).toBe(15);
    expect(saveDcForLevel(5)).toBe(17);
    expect(saveDcForLevel(6)).toBe(17);
    expect(saveDcForLevel(7)).toBe(18);
    expect(saveDcForLevel(8)).toBe(18);
    expect(saveDcForLevel(9)).toBe(19);
  });
});
