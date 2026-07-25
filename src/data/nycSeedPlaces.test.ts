import { NYC_SEED_PLACES, AREA_ORDER } from './nycSeedPlaces';
import { DRAFT_CHECKLISTS } from './draftChecklists';
import { computeStatus } from '@/domain/status';

describe('NYC_SEED_PLACES', () => {
  it('has 70 real restaurants (50 Restaurant Week + 20 GF guide)', () => {
    expect(NYC_SEED_PLACES).toHaveLength(70);
  });

  it('gives every place a unique id', () => {
    const ids = NYC_SEED_PLACES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every place a non-empty address and a working maps search link', () => {
    NYC_SEED_PLACES.forEach((place) => {
      expect(place.address.length).toBeGreaterThan(0);
      expect(place.mapsUrl).toContain('https://www.google.com/maps/search/');
      expect(place.mapsUrl).toContain(encodeURIComponent(place.name).slice(0, 5));
    });
  });

  it('assigns every place to one of the known landing-page areas', () => {
    NYC_SEED_PLACES.forEach((place) => {
      expect(AREA_ORDER).toContain(place.area);
    });
  });

  it('seeds every place as unconfirmed (arrives unknown, per PRD §6 seeding)', () => {
    NYC_SEED_PLACES.forEach((place) => {
      expect(place.confirmations).toEqual([]);
      expect(place.menuDepth.confirmedSafeItems).toBe(0);
      expect(computeStatus(place)).toBe('unknown');
    });
  });

  it('gives most places an empty checklist, except the handful with a seeded draft', () => {
    const draftIds = new Set(Object.keys(DRAFT_CHECKLISTS));
    NYC_SEED_PLACES.forEach((place) => {
      if (draftIds.has(place.id)) {
        expect(place.checklist).toEqual(DRAFT_CHECKLISTS[place.id]);
      } else {
        expect(place.checklist).toEqual([]);
      }
    });
  });

  it("never seeds a checklist field above ally-researched — a draft still can't confirm anything", () => {
    NYC_SEED_PLACES.forEach((place) => {
      place.checklist.forEach((field) => {
        expect(field.tier).toBe('ally-researched');
      });
    });
  });

  it('attaches research to every place, never a bare celiac verdict as fact', () => {
    NYC_SEED_PLACES.forEach((place) => {
      expect(place.research).toBeDefined();
      expect(place.research?.summary.length).toBeGreaterThan(0);
      expect(['promising', 'proceed-with-caution', 'risky', 'unknown']).toContain(
        place.research?.signal,
      );
    });
  });

  it('marks hasDedicatedMenu only for gfKitchenStatus === dedicated_menu', () => {
    NYC_SEED_PLACES.forEach((place) => {
      expect(place.menuDepth.hasDedicatedMenu).toBe(
        place.research?.gfKitchenStatus === 'dedicated_menu',
      );
    });
  });

  describe('googleReviews', () => {
    it('gives nearly every place real Google review data — 68 of 70 — honestly leaving the other 2 undefined rather than guessing', () => {
      const withData = NYC_SEED_PLACES.filter((p) => p.googleReviews !== undefined);
      const withoutData = NYC_SEED_PLACES.filter((p) => p.googleReviews === undefined);
      // See nycRestaurantDetails.ts's header note for why these two
      // specifically have no number after multiple search attempts each,
      // across two research passes — not an oversight.
      expect(withoutData.map((p) => p.name).sort()).toEqual(['Casa Oaxaca', 'Tap NYC']);
      expect(withData.length).toBe(68);
    });

    it('keeps every rating within the real 0-5 star range', () => {
      NYC_SEED_PLACES.forEach((place) => {
        if (!place.googleReviews) return;
        expect(place.googleReviews.rating).toBeGreaterThan(0);
        expect(place.googleReviews.rating).toBeLessThanOrEqual(5);
      });
    });

    it('keeps every review count a positive integer', () => {
      NYC_SEED_PLACES.forEach((place) => {
        if (!place.googleReviews) return;
        expect(place.googleReviews.reviewCount).toBeGreaterThan(0);
        expect(Number.isInteger(place.googleReviews.reviewCount)).toBe(true);
      });
    });

    it('only sets a food quality note alongside a non-"none" concern level', () => {
      NYC_SEED_PLACES.forEach((place) => {
        if (place.googleReviews?.foodQualityNote) {
          expect(place.googleReviews.foodQualityConcern).not.toBe('none');
          expect(place.googleReviews.foodQualityConcern).toBeDefined();
        }
      });
    });
  });
});
