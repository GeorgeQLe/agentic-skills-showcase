#!/usr/bin/env bash
set -euo pipefail

# Validates that committed Skills Showcase imported assets are fresh.
# Usage: scripts/validate-skills-showcase-data.sh

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

cd "$REPO_ROOT"
exec node scripts/import-skills-catalog.mjs --check
