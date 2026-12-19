/** Returns a uniformly random element of a non-empty list. */
export function pickRandom<T>(list: readonly T[]): T {
  if (list.length === 0) {
    throw new Error('Cannot pick from an empty list.');
  }
  return list[Math.floor(Math.random() * list.length)];
}
