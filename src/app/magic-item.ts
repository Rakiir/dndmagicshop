import { Spell } from './data/spells';

/** An item for sale in the shop, with one spell bound to it. */
export interface MagicItem {
  /** Unique id, used to track the item in the list. */
  id: number;
  /** Item name without the spell, e.g. "Ancient Amulet". */
  name: string;
  spell: Spell;
  /** Link to the spell's page on D&D Beyond. */
  spellUrl: string;
  /** Saving throw DC, or null when the spell has no saving throw. */
  saveDc: number | null;
}

const DND_BEYOND_SPELLS_URL = 'https://www.dndbeyond.com/spells/';

/** Builds the D&D Beyond URL for a spell, e.g. "Bigby's Hand" becomes ".../bigbys-hand". */
export function spellUrl(spellName: string): string {
  const slug = spellName
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return DND_BEYOND_SPELLS_URL + slug;
}

/**
 * Saving throw DC for a spell stored in an item, by spell level
 * (DMG table "Spell Scroll": levels 0-2 DC 13, 3-4 DC 15, 5-6 DC 17, 7-8 DC 18, 9 DC 19).
 */
export function saveDcForLevel(level: number): number {
  if (level <= 2) return 13;
  if (level <= 4) return 15;
  if (level <= 6) return 17;
  if (level <= 8) return 18;
  return 19;
}
