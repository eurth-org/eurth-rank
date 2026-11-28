import { describe, expect, it } from 'vitest';
import { glossary, termArt } from '../src/content/glossary';
import { describePoster, PLATE, plateSvg, POSTER, posterRanks, posterSvg } from '../src/rank/chart';
import { startForce } from '../src/rank/edit';
import { decodeForce, encodeForce, fitsInLink } from '../src/rank/link';
import { toJson, toMarkdown } from '../src/rank/markdown';
import { cleanForce, cloths, rankCount } from '../src/rank/model';
import { nations, randomForce } from '../src/rank/random';
import { templateById, templates } from '../src/rank/templates';
import { checkForce } from '../src/rank/validate';

const aldermoor = templateById('commonwealth')!.force;

describe('the Markdown export', () => {
  const text = toMarkdown(aldermoor, 'https://rank.eurth.org/?d=1.abc');
  const lines = text.split('\n');

  it('has a heading, a table a branch, and ends with the link that brings it back', () => {
    expect(lines[0]).toBe('## Ranks and insignia of Aldermoor');
    expect(lines.filter((l) => l.startsWith('### '))).toEqual(['### Army', '### Navy', '### Air Force']);
    expect(lines).toContain('Insignia in gold on olive.');
    expect(lines).toContain('| NATO code | Rank | Abbreviation | Grade | Worn on | Insignia |');
    // The shared helper writes every cell literally, so the hyphen of a code is escaped too.
    expect(lines).toContain('| OF\\-5 | Colonel | Col | Officers | Shoulder board | a crown above two pips |');
    expect(lines).toContain('| OR\\-2 | Private | Pte | Enlisted | Sleeve | none |');
    expect(text.trimEnd().endsWith('[Open these ranks in Rank](https://rank.eurth.org/?d=1.abc)')).toBe(true);
    // A row a rank, and a header and a rule a branch.
    expect(lines.filter((l) => l.startsWith('|'))).toHaveLength(rankCount(aldermoor) + aldermoor.branches.length * 2);
  });

  it('writes what was typed literally, so it cannot turn into markup', () => {
    const force = cleanForce({ nation: '*Bold* [x](y)', branches: [{ name: '# Army | Navy', kind: 'army', piping: '#9b1c1c', ranks: [{ name: 'Chief | of _Staff_', abbr: '`x`', code: 'OF-9' }, { name: '' }] }, { name: 'Empty', kind: 'other' }] });
    const out = toMarkdown(force, 'https://rank.eurth.org/');
    expect(out).not.toContain('## Ranks and insignia of *Bold*');
    expect(out).not.toMatch(/^### # Army/m);
    const row = out.split('\n').find((l) => l.startsWith('| ') && l.includes('Chief'))!;
    // Six cells: the bar a visitor typed did not make a seventh.
    expect(row.replace(/\\\|/g, '').split('|')).toHaveLength(8);
    expect(out).toContain('Unnamed rank');
    expect(out).toContain('edged in scarlet');
    expect(out).toContain('No ranks yet.');
    expect(toMarkdown(cleanForce({}), 'https://rank.eurth.org/').split('\n')[0]).toBe('## Ranks and insignia');
  });
});

describe('the JSON export', () => {
  it('is the force as data, with its link', () => {
    const data = JSON.parse(toJson(aldermoor, 'https://rank.eurth.org/?d=1.abc'));
    expect(data.nation).toBe('Aldermoor');
    expect(data.link).toBe('https://rank.eurth.org/?d=1.abc');
    expect(data.branches.map((b: { name: string }) => b.name)).toEqual(['Army', 'Navy', 'Air Force']);
    expect(data.branches[0].ranks[5]).toEqual({ name: 'Colonel', abbreviation: 'Col', code: 'OF-5', grade: 'officer', wornOn: 'shoulder', insignia: 'a crown above two pips', design: 'c1p2' });
    expect(data.branches[0]).not.toHaveProperty('piping');
    expect(toJson(aldermoor, 'x').endsWith('}\n')).toBe(true);
  });
});

describe('a random force', () => {
  // A dice that always comes up the same, so the tests do.
  const dice = (seed: number) => () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);

  it('is whole, fits in a link and gives the checks nothing to say', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const force = randomForce(dice(seed));
      expect(nations).toContain(force.nation);
      expect(force.branches.length, `seed ${seed}`).toBeGreaterThanOrEqual(3);
      expect(force.branches.length).toBeLessThanOrEqual(4);
      expect(force.branches.slice(0, 3).map((b) => b.kind)).toEqual(['army', 'navy', 'air']);
      for (const branch of force.branches) {
        expect(cloths.some((c) => c.hex === branch.cloth), branch.cloth).toBe(true);
        expect(['gold', 'silver']).toContain(branch.metal);
        expect(branch.piping).not.toBe(branch.cloth);
        expect(branch.ranks.length).toBeGreaterThanOrEqual(9);
      }
      expect(checkForce(force), `seed ${seed}`).toEqual([]);
      expect(fitsInLink(force), `seed ${seed}`).toBe(true);
      expect(decodeForce(encodeForce(force))).toEqual(force);
    }
  });

  it('differs from roll to roll, and never hands back a template itself', () => {
    const rolls = new Set(Array.from({ length: 30 }, (_, i) => encodeForce(randomForce(dice(i + 1)))));
    expect(rolls.size).toBeGreaterThan(20);
    const before = JSON.stringify(templates);
    const force = randomForce(dice(7));
    force.branches[0]!.ranks[0]!.name = 'Changed';
    expect(JSON.stringify(templates)).toBe(before);
    expect(randomForce().branches.length).toBeGreaterThanOrEqual(3);
  });
});

describe('the poster', () => {
  it('shows a handful of ranks that carry something, from every branch', () => {
    for (const { id, force } of templates) {
      const shown = posterRanks(force);
      expect(shown.length, id).toBeGreaterThanOrEqual(4);
      expect(shown.length, id).toBeLessThanOrEqual(6);
      expect(shown.every(({ rank }) => rank.elements.length > 0), id).toBe(true);
      expect(new Set(shown.map(({ rank }) => rank.id)).size, id).toBe(shown.length);
      expect(new Set(shown.map(({ branch }) => branch.id)).size, id).toBe(force.branches.length);
      const svg = posterSvg(force, { idPrefix: `p-${id}` });
      expect(svg).toContain(`viewBox="0 0 ${POSTER.width} ${POSTER.height}"`);
      expect(svg.match(/<svg x=/g), id).toHaveLength(shown.length);
      expect(svg).not.toMatch(/NaN|undefined/);
      expect(describePoster(force)).toContain(force.nation);
    }
    expect(posterRanks(aldermoor).map(({ rank }) => rank.name)).toEqual(['Field Marshal', 'Colonel', 'Second Lieutenant', 'Warrant Officer Class One', 'Captain', 'Group Captain']);
    expect(describePoster(aldermoor)).toMatch(/^Rank insignia of Aldermoor, side by side: Field Marshal \(Army, a crown above a wreath\); /);
  });

  it('copes with a force that has nothing to show', () => {
    const empty = cleanForce({ nation: 'Nowhere', branches: [{ name: 'Army', kind: 'army', ranks: [{ name: 'Private' }] }] });
    expect(posterRanks(empty)).toEqual([]);
    expect(posterSvg(empty)).toContain('Nowhere has no insignia yet.');
    expect(describePoster(cleanForce({}))).toBe('A nation has no insignia yet.');
    expect(posterRanks(startForce()).length).toBe(6);
  });
});

describe('the glossary’s pictures', () => {
  it('each resolve to a real rank that shows the term, and draw', () => {
    const pictured = glossary.filter((entry) => entry.art);
    expect(pictured.length).toBeGreaterThanOrEqual(20);
    for (const entry of pictured) {
      const art = termArt(entry)!;
      const svg = plateSvg(art.force, art.branch, art.rank, { idPrefix: `t-${entry.id}` });
      expect(svg).toContain(`viewBox="0 0 ${PLATE.width} ${PLATE.height}"`);
      expect(svg).toContain(`<title id="t-${entry.id}-title">`);
    }
    const kinds = (id: string) => termArt(glossary.find((e) => e.id === id)!)!.rank.elements.map((e) => e.kind);
    expect(kinds('chevron')).toContain('chevron');
    expect(kinds('pip')).toEqual(['pip']);
    expect(kinds('rocker')).toContain('rocker');
    expect(kinds('wreath')).toContain('wreath');
    expect(kinds('emblem')).toEqual(['emblem']);
    expect(termArt(glossary.find((e) => e.id === 'curl')!)!.rank.elements[0]!.curl).toBe(true);
    expect(termArt(glossary.find((e) => e.id === 'collar-patch')!)!.rank.wear).toBe('collar');
    expect(termArt(glossary.find((e) => e.id === 'piping')!)!.branch.piping).not.toBe('');
    expect(termArt(glossary.find((e) => e.id === 'rank')!)).toBeUndefined();
    expect(() => termArt({ id: 'x', term: 'X', definition: '', art: ['commonwealth', 'Army', 'Grand Poobah'] })).toThrow(/Grand Poobah/);
  });
});
