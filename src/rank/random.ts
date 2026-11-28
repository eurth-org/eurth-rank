/**
 * A force out of the hat: the quickest way in for a newcomer. Each of the three services takes
 * its ladder from one of the templates, picked separately, so an army in the Commonwealth
 * pattern may sail beside a navy in the Eastern one. Cloth, metal and piping are rolled too, and
 * now and then a fourth branch joins.
 */
import { cleanForce, cloneForce, metals, type Branch, type Force } from './model';
import { templates } from './templates';

export const nations = ['Port Verity', 'Hohenfels', 'Saint Morrow', 'Upper Brack', 'Vellamere', 'Tarn Hollow', 'Ostmark Reach', 'Calder Sound', 'The Loose Isles', 'Marrowgate', 'Nine Rivers', 'Greywater'] as const;

const clothFor: Record<Branch['kind'], string[]> = {
  army: ['#1d2b1f', '#4b5320', '#5d6660', '#b9a36b', '#d2c29a', '#9b1c1c'],
  navy: ['#14213d', '#16181a', '#f2f2ee'],
  air: ['#3d5a80', '#8fb4d6', '#5d6660', '#16181a'],
  other: ['#16181a', '#5b1a28', '#14213d', '#5d6660'],
};
const pipings = ['', '', '#9b1c1c', '#e8c46a', '#f2f2ee', '#8fb4d6'];

export function randomForce(random: () => number = Math.random): Force {
  const pick = <T>(list: readonly T[]): T => list[Math.min(list.length - 1, Math.floor(random() * list.length))]!;
  const full = templates.filter((t) => t.force.branches.length === 3);
  const branches = [0, 1, 2].map((i) => pick(full).force.branches[i]!);
  if (random() < 0.3) branches.push(pick(templates.find((t) => t.id === 'small')!.force.branches));
  const force = cloneForce({ nation: pick(nations), branches });
  for (const branch of force.branches) {
    branch.cloth = pick(clothFor[branch.kind]);
    branch.metal = pick(metals.slice(0, 2));
    branch.piping = pick(pipings);
    if (branch.piping === branch.cloth) branch.piping = '';
  }
  // Fresh ids, so nothing is shared with the templates.
  return cleanForce({ nation: force.nation, branches: force.branches.map(({ id: _id, ranks, ...b }) => ({ ...b, ranks: ranks.map(({ id: _rank, ...r }) => r) })) });
}
