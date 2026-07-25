import { colors } from './colors';

export const typography = {
  eyebrow: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
    color: colors.muted,
  },
  title: {
    fontSize: 26,
    fontWeight: '800' as const,
    letterSpacing: -0.3,
    color: colors.ink,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800' as const,
    letterSpacing: -0.2,
    color: colors.ink,
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.ink,
  },
  sub: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  mono: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.muted,
  },
  figure: {
    fontFamily: 'monospace',
    fontSize: 30,
    fontWeight: '700' as const,
    color: colors.ink,
  },
};
