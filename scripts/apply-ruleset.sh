#!/usr/bin/env bash
# Sets the ruleset main-tore on a repo: changes to main only by pull request, no deletion, no force push,
# and the checks ci (GitHub Actions), qa-gate and security-gate, each bound to the app that may set it.
#   QA_APP_ID=<id> SECURITY_APP_ID=<id> scripts/apply-ruleset.sh <owner/repo>
# The app IDs are in docs/runbooks/konten.md of V-nkrets. DRY_RUN=1 prints the JSON instead of sending it.
set -euo pipefail

repo=${1:-}
if ! [[ $repo =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]]; then
  echo "Aufruf: QA_APP_ID=<id> SECURITY_APP_ID=<id> $0 <owner/repo>" >&2
  exit 2
fi
for id in "${QA_APP_ID:-}" "${SECURITY_APP_ID:-}"; do
  if ! [[ $id =~ ^[0-9]+$ ]]; then
    echo "QA_APP_ID und SECURITY_APP_ID müssen App-IDs (Zahlen) sein" >&2
    exit 2
  fi
done

ruleset="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/rulesets/main-tore.json"
json=$(sed -e "s/\"QA_APP_ID\"/$QA_APP_ID/" -e "s/\"SECURITY_APP_ID\"/$SECURITY_APP_ID/" "$ruleset")

if [ "${DRY_RUN:-0}" = 1 ]; then
  printf '%s\n' "$json"
else
  printf '%s\n' "$json" | gh api --method POST "repos/$repo/rulesets" --input -
fi
