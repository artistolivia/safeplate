#!/usr/bin/env bash
#
# Fails if personal or machine-specific data would be PUBLISHED.
#
# Only inspects git-tracked content. Local build artifacts (.expo/, ios/,
# android/, dist/, coverage/) are full of absolute paths from your machine
# but are gitignored and never pushed — scanning them with `grep -r` produces
# hundreds of false positives. `git grep` is the correct tool here.
#
# Checks patterns rather than literal identifiers, so this file never has to
# contain the very strings it guards against.
#
# Usage:
#   ./scripts/scrub-check.sh                # files + git history
#   ./scripts/scrub-check.sh --files-only   # skip history (use before the
#                                           # history has been cleaned)
set -uo pipefail
fail=0
SELF='scripts/scrub-check.sh'
FILES_ONLY=0
[ "${1:-}" = "--files-only" ] && FILES_ONLY=1

echo "== tracked files: absolute local paths =="
while IFS= read -r pat; do
  hits=$(git grep -nIE "$pat" -- . ":!package-lock.json" ":!$SELF" 2>/dev/null || true)
  if [ -n "$hits" ]; then
    echo "  LEAK  $pat"; echo "$hits" | sed 's/^/        /'; fail=1
  else
    echo "  ok    $pat"
  fi
done <<'PATTERNS'
/Users/[A-Za-z0-9._-]+
/home/[A-Za-z0-9._-]+
[A-Za-z]:\\Users\\
PATTERNS

echo "== tracked files: personal email addresses =="
emails=$(git grep -hIoE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}" \
  -- . ":!package-lock.json" ":!$SELF" 2>/dev/null \
  | grep -viE "users\.noreply\.github\.com|example\.(com|org)|@(types|testing-library|expo|babel|react|jest|eslint)/" || true)
if [ -n "$emails" ]; then
  echo "  LEAK  $(echo "$emails" | sort -u | tr '\n' ' ')"; fail=1
else
  echo "  ok    none found"
fi

if [ "$FILES_ONLY" -eq 1 ]; then
  echo "== git history: SKIPPED (--files-only) =="
else
  echo "== git history: commit identities =="
  bad=$(git log --format='%ae%n%ce' 2>/dev/null | sort -u | grep -vE '@users\.noreply\.github\.com$|^noreply@github\.com$' || true)
  if [ -n "$bad" ]; then
    echo "  LEAK  non-noreply address in history:"
    git log --format='        %h  %an <%ae>  |  %cn <%ce>'
    fail=1
  else
    echo "  ok    all commits use a noreply address"
  fi
fi

[ $fail -eq 0 ] && echo "PASS" || echo "FAIL"
exit $fail