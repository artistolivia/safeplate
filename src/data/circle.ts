import type { Circle } from '@/types';

/** The one demo circle Maya, Sam, Priya, and Jordan share (PRD §7). */
export const CIRCLE: Circle = {
  id: 'c-gluten-detectives',
  name: 'The Gluten Detectives',
  memberIds: ['u-maya', 'u-sam', 'u-priya', 'u-jordan'],
  lists: [
    {
      id: 'list-date-night',
      name: 'Date night',
      items: [
        { placeId: 'luna-ramen', addedByUserId: 'u-maya' },
        {
          placeId: 'copper-fig',
          addedByUserId: 'u-sam',
          note: 'Chef confirmed the fryer — worth a Friday reservation',
        },
      ],
    },
    {
      id: 'list-near-office',
      name: 'Near the office',
      items: [
        { placeId: 'green-table', addedByUserId: 'u-jordan', note: 'Draft checklist started' },
        { placeId: 'sunrise-diner', addedByUserId: 'u-sam' },
      ],
    },
  ],
  activity: [
    {
      id: 'a-1',
      actorId: 'u-sam',
      action: 'added-evidence',
      detail: 'Sam added a menu photo and staff-training note for Luna Ramen',
      date: '2027-02-20',
    },
    {
      id: 'a-2',
      actorId: 'u-maya',
      action: 'confirmed-field',
      detail: 'Maya confirmed the broth base at Luna Ramen — community-verified',
      date: '2027-02-22',
    },
    {
      id: 'a-3',
      actorId: 'u-jordan',
      action: 'added-place',
      detail: 'Jordan added Green Table Cafe and started the draft checklist',
      date: '2027-03-01',
    },
    {
      id: 'a-4',
      actorId: 'u-sam',
      action: 'added-evidence',
      detail: 'Sam paste-linked a review mentioning the toaster question at Green Table',
      date: '2027-03-05',
    },
    {
      id: 'a-5',
      actorId: 'u-priya',
      action: 'voted',
      detail: 'Priya voted for Luna Ramen in the "Maya\'s birthday" plan',
      date: '2027-03-18',
    },
    {
      id: 'a-6',
      actorId: 'u-sam',
      action: 'created-plan',
      detail: 'Sam created a plan: "Maya\'s birthday" — 6 people, Saturday',
      date: '2027-03-16',
    },
  ],
};
