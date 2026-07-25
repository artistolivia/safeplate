# SafePlate — Expo SDK 54

This project is deliberately pinned to **Expo SDK 54** (`expo@54.0.36`, React Native
0.81.5, React 19.1.0, expo-router ~6.0.24), not whatever `create-expo-app` scaffolds
by default. Read the versioned docs at https://docs.expo.dev/versions/v54.0.0/ before
changing dependencies — do not run a bare `npx expo install <pkg>` without checking it
resolves to an SDK-54-compatible version, and do not let `npm install` float any of the
core Expo/React Native packages onto a newer SDK line.

**Always install packages with `npx expo install <pkg>`, not `npm install`** — including
dev dependencies, via `npx expo install <pkg> -- --save-dev`. `expo install` resolves
Expo/React Native packages to SDK-54-compatible versions and passes everything else
through to npm, so it's always the safe default even for non-Expo tooling deps.

See `README.md` for architecture, scripts, and testing conventions.

## Tooling

- `npm run lint` / `npx expo lint` — ESLint (flat config, `eslint-config-expo` +
  `eslint-plugin-prettier`, so Prettier violations surface as lint errors, not just
  a separate formatting pass)
- `npx prettier --write .` — format directly
- `npm run typecheck` — `tsc --noEmit` (`strict: true` in `tsconfig.json`)
- `npm test` / `npm run test:watch` / `npm run test:coverage` — Jest via `jest-expo` +
  `@testing-library/react-native` (v14, using the `test-renderer` package, not the
  deprecated `react-test-renderer`)
- `npx expo-doctor` — Expo project health check

Pre-commit: Husky runs `npx lint-staged` (`.lintstagedrc.json`), which formats and
lints staged files before each commit. CI (`.github/workflows/ci.yml`) runs
`expo lint`, `tsc --noEmit`, `jest`, and `expo-doctor` on every push/PR. A Claude Code
`PostToolUse` hook (`.claude/settings.json`) also runs Prettier + `eslint --fix` on
every file Claude edits or writes.
