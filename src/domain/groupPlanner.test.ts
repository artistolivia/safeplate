import { shortlistForGroup } from './groupPlanner';
import type { Place } from '@/types';

const NOW = '2027-04-02';

function place(id: string, overrides: Partial<Place> = {}): Place {
  return {
    id,
    name: id,
    cuisine: 'Test',
    neighborhood: 'Test',
    area: 'Test',
    address: '1 Test St',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1+Test+St',
    priceTier: 1,
    claimed: false,
    decayMonths: 9,
    confirmations: [{ userId: 'u1', date: '2027-01-01' }],
    checklist: [],
    menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: false },
    ...overrides,
  };
}

describe('shortlistForGroup', () => {
  it('excludes places below the minimum menu depth', () => {
    const places = [
      place('thin', { menuDepth: { confirmedSafeItems: 1, hasDedicatedMenu: false } }),
    ];
    expect(shortlistForGroup(places, { minMenuDepth: 3, asOfIso: NOW })).toEqual([]);
  });

  it('excludes places that are not currently verified', () => {
    const places = [
      place('unknown', {
        confirmations: [],
        menuDepth: { confirmedSafeItems: 5, hasDedicatedMenu: true },
      }),
      place('stale', {
        confirmations: [{ userId: 'u1', date: '2025-01-01' }],
        menuDepth: { confirmedSafeItems: 5, hasDedicatedMenu: true },
      }),
    ];
    expect(shortlistForGroup(places, { minMenuDepth: 3, asOfIso: NOW })).toEqual([]);
  });

  it('includes verified places meeting the menu depth bar, sorted deepest first', () => {
    const places = [
      place('shallow', { menuDepth: { confirmedSafeItems: 3, hasDedicatedMenu: false } }),
      place('deep', { menuDepth: { confirmedSafeItems: 6, hasDedicatedMenu: true } }),
    ];
    const result = shortlistForGroup(places, { minMenuDepth: 3, asOfIso: NOW });
    expect(result.map((p) => p.id)).toEqual(['deep', 'shallow']);
  });

  it('defaults asOfIso to now when omitted', () => {
    const places = [
      place('fresh', {
        confirmations: [{ userId: 'u1', date: new Date().toISOString() }],
        menuDepth: { confirmedSafeItems: 4, hasDedicatedMenu: false },
      }),
    ];
    expect(shortlistForGroup(places, { minMenuDepth: 3 })).toHaveLength(1);
  });
});
