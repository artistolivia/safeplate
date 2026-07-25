import { ALL_USERS, SAMPLE_PROFILES, CIRCLE_ONLY_USERS, getUserById } from './users';
import { PLACES, getPlaceById } from './places';
import { WISHES, wishesForPlace } from './wishes';
import { MENU_REQUESTS, requestsForPlace } from './menuRequests';
import { CIRCLE } from './circle';
import { DEMAND_REPORTS, getDemandReportById } from './demandReports';

describe('users', () => {
  it('has exactly one sample profile per role', () => {
    const roles = SAMPLE_PROFILES.map((p) => p.role).sort();
    expect(roles).toEqual(['ally', 'celiac', 'restaurant']);
  });

  it('combines sample and circle-only users without id collisions', () => {
    const ids = ALL_USERS.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ALL_USERS.length).toBe(SAMPLE_PROFILES.length + CIRCLE_ONLY_USERS.length);
  });

  it('getUserById finds known users and returns undefined for unknown ids', () => {
    expect(getUserById('u-maya')?.name).toBe('Maya Chen');
    expect(getUserById('does-not-exist')).toBeUndefined();
  });

  it('the restaurant sample profile links to a claimed place', () => {
    const restaurantUser = SAMPLE_PROFILES.find((p) => p.role === 'restaurant');
    expect(restaurantUser?.restaurantPlaceId).toBeTruthy();
    const place = getPlaceById(restaurantUser!.restaurantPlaceId!);
    expect(place?.claimed).toBe(true);
  });

  it('only celiac profiles carry a severity profile', () => {
    ALL_USERS.forEach((user) => {
      if (user.role === 'celiac') {
        expect(user.severity).toBeDefined();
      } else {
        expect(user.severity).toBeUndefined();
      }
    });
  });
});

describe('places', () => {
  it('covers every status in the sample set', () => {
    // Sanity: at least the places we designed exist.
    const ids = PLACES.map((p) => p.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'luna-ramen',
        'copper-fig',
        'green-table',
        'fonda-maiz',
        'bartletts-pub',
        'sunrise-diner',
      ]),
    );
  });

  it('getPlaceById finds known places and returns undefined otherwise', () => {
    expect(getPlaceById('luna-ramen')?.name).toBe('Luna Ramen');
    expect(getPlaceById('nope')).toBeUndefined();
  });

  it('every checklist field references a valid trust tier and has a date/value', () => {
    PLACES.forEach((place) => {
      place.checklist.forEach((field) => {
        expect(field.value.length).toBeGreaterThan(0);
        expect(field.date.length).toBeGreaterThan(0);
        expect([
          'self-reported',
          'ally-researched',
          'celiac-confirmed',
          'community-verified',
        ]).toContain(field.tier);
      });
    });
  });

  it("bartlett's pub has a reacted confirmation (models the avoid status)", () => {
    const bartletts = getPlaceById('bartletts-pub');
    expect(bartletts?.confirmations.some((c) => c.reacted)).toBe(true);
  });
});

describe('wishes', () => {
  it('wishesForPlace filters correctly and is empty for places with no wishes', () => {
    expect(wishesForPlace('fonda-maiz').length).toBeGreaterThanOrEqual(5);
    expect(wishesForPlace('copper-fig')).toEqual([]);
  });

  it('every wish references a place that exists', () => {
    WISHES.forEach((wish) => {
      expect(getPlaceById(wish.placeId)).toBeDefined();
    });
  });
});

describe('menu requests', () => {
  it('requestsForPlace sorts by votes descending', () => {
    const requests = requestsForPlace('luna-ramen');
    const votes = requests.map((r) => r.upvotes);
    expect(votes).toEqual([...votes].sort((a, b) => b - a));
  });

  it('returns an empty array for a place with no requests', () => {
    expect(requestsForPlace('bartletts-pub')).toEqual([]);
  });

  it('every request references a place that exists', () => {
    MENU_REQUESTS.forEach((request) => {
      expect(getPlaceById(request.placeId)).toBeDefined();
    });
  });
});

describe('circle', () => {
  it('every member id resolves to a known user', () => {
    CIRCLE.memberIds.forEach((id) => {
      expect(getUserById(id)).toBeDefined();
    });
  });

  it('every shared-list item references a real place and a real member', () => {
    CIRCLE.lists.forEach((list) => {
      list.items.forEach((item) => {
        expect(getPlaceById(item.placeId)).toBeDefined();
        expect(getUserById(item.addedByUserId)).toBeDefined();
      });
    });
  });

  it('every activity item references a real actor', () => {
    CIRCLE.activity.forEach((item) => {
      expect(getUserById(item.actorId)).toBeDefined();
    });
  });
});

describe('demand reports', () => {
  it('has exactly one verified and one unverified report for Luna Ramen', () => {
    const forLuna = DEMAND_REPORTS.filter((r) => r.restaurantPlaceId === 'luna-ramen');
    expect(forLuna).toHaveLength(2);
    expect(forLuna.filter((r) => r.verified)).toHaveLength(1);
    expect(forLuna.filter((r) => !r.verified)).toHaveLength(1);
  });

  it('the unverified report has listingToday/nextSteps but not safetyRecord/timeline', () => {
    const report = DEMAND_REPORTS.find((r) => !r.verified)!;
    expect(report.listingToday).toBeDefined();
    expect(report.nextSteps).toBeDefined();
    expect(report.safetyRecord).toBeUndefined();
    expect(report.timeline).toBeUndefined();
  });

  it('the verified report has safetyRecord/timeline but not listingToday/nextSteps', () => {
    const report = DEMAND_REPORTS.find((r) => r.verified)!;
    expect(report.safetyRecord).toBeDefined();
    expect(report.timeline).toBeDefined();
    expect(report.listingToday).toBeUndefined();
    expect(report.nextSteps).toBeUndefined();
  });

  it('getDemandReportById finds known reports and returns undefined otherwise', () => {
    expect(getDemandReportById('dr-2026-06')?.period).toBe('June 2026');
    expect(getDemandReportById('nope')).toBeUndefined();
  });
});
