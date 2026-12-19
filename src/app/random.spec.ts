import { pickRandom } from './random';

describe('pickRandom', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('throws on an empty list', () => {
    expect(() => pickRandom([])).toThrowError('Cannot pick from an empty list.');
  });

  it('returns the only element of a one-item list', () => {
    expect(pickRandom(['only'])).toBe('only');
  });

  it('maps the full range of Math.random onto the list', () => {
    const list = ['a', 'b', 'c', 'd'];
    const random = vi.spyOn(Math, 'random');

    random.mockReturnValue(0);
    expect(pickRandom(list)).toBe('a');

    random.mockReturnValue(0.5);
    expect(pickRandom(list)).toBe('c');

    random.mockReturnValue(0.9999999);
    expect(pickRandom(list)).toBe('d');
  });
});
