/**
 * Palette lifted from docs/mockups/demand-report-mockup.html / demand-report-verified-mockup.html
 * so the native app and the report mockups read as one visual system.
 */
export const colors = {
  ink: '#1F2A24',
  muted: '#5C665F',
  paper: '#FBF9F4',
  field: '#EFF1E9',
  yolk: '#D98E22',
  verdant: '#2E6B4F',
  rust: '#B4552D',
  avoid: '#A5312B',
  line: '#D9DBCF',
  white: '#FFFFFF',
} as const;

export type ColorToken = keyof typeof colors;
