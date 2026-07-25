import { ALL_CAPABILITIES, CAPABILITY_LABEL, can, canConfirmSafety } from './permissions';
import type { Role } from '@/types';

const ROLES: Role[] = ['celiac', 'ally', 'restaurant'];

describe('permission matrix (PRD Appendix A)', () => {
  it('only the celiac role can confirm a safety field', () => {
    expect(canConfirmSafety('celiac')).toBe(true);
    expect(canConfirmSafety('ally')).toBe(false);
    expect(canConfirmSafety('restaurant')).toBe(false);
  });

  it('celiac and ally can both create wishes and menu requests', () => {
    expect(can('celiac', 'create-wish')).toBe(true);
    expect(can('ally', 'create-wish')).toBe(true);
    expect(can('restaurant', 'create-wish')).toBe(false);

    expect(can('celiac', 'create-menu-request')).toBe(true);
    expect(can('ally', 'create-menu-request')).toBe(true);
    expect(can('restaurant', 'create-menu-request')).toBe(false);
  });

  it('only restaurants can post restaurant updates or view the demand dashboard', () => {
    expect(can('restaurant', 'post-restaurant-update')).toBe(true);
    expect(can('restaurant', 'view-demand-dashboard')).toBe(true);
    expect(can('celiac', 'post-restaurant-update')).toBe(false);
    expect(can('ally', 'view-demand-dashboard')).toBe(false);
  });

  it('restaurants cannot view circle content', () => {
    expect(can('restaurant', 'view-circle')).toBe(false);
    expect(can('restaurant', 'add-place')).toBe(false);
    expect(can('restaurant', 'invite-members')).toBe(false);
  });

  it('ally can fill checklist drafts but never confirm them', () => {
    expect(can('ally', 'fill-checklist-draft')).toBe(true);
    expect(can('ally', 'confirm-safety-field')).toBe(false);
  });

  it('has a readable label for every capability', () => {
    ALL_CAPABILITIES.forEach((capability) => {
      expect(CAPABILITY_LABEL[capability]).toBeTruthy();
    });
  });

  it('every role has a defined answer (true or false) for every capability', () => {
    ROLES.forEach((role) => {
      ALL_CAPABILITIES.forEach((capability) => {
        expect(typeof can(role, capability)).toBe('boolean');
      });
    });
  });
});
