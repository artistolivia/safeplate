import { APP_NOW } from '@/data/constants';
import { PLACES } from '@/data/places';

import { sortByFitScore, trustRank } from './celiacFitScore';
import { computeStatus } from './status';

describe('landing-page ranking against the real seed data', () => {
  const sorted = sortByFitScore(PLACES, APP_NOW);

  it('places every confirmed restaurant above every unconfirmed one', () => {
    const lastConfirmed = sorted.reduce(
      (last, p, i) => (['verified', 'stale'].includes(computeStatus(p, APP_NOW)) ? i : last),
      -1,
    );
    const firstUnknown = sorted.findIndex((p) => computeStatus(p, APP_NOW) === 'unknown');
    expect(lastConfirmed).toBeLessThan(firstUnknown);
  });

  it('ranks The Copper Fig above every unconfirmed place (was rank 13 of 76)', () => {
    expect(sorted.findIndex((p) => p.name === 'The Copper Fig')).toBeLessThan(
      sorted.findIndex((p) => computeStatus(p, APP_NOW) === 'unknown'),
    );
  });

  it('pins the reaction-reported place last', () => {
    expect(trustRank(sorted[sorted.length - 1], APP_NOW)).toBe(0);
  });
});
