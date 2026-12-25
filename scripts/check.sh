#!/usr/bin/env bash
# The check to run before merging: aspire.config.json is valid JSON and pins the skills to a full commit ID,
# and the docs site builds.
set -euo pipefail
cd "$(dirname "$0")/.."

python3 - <<'PY'
import json, re, sys

config = json.load(open("aspire.config.json", encoding="utf-8"))
for name, source in config.get("skillSources", {}).items():
    if not re.fullmatch(r"[0-9a-f]{40}", source.get("ref", "")):
        sys.exit(f"skillSources.{name}.ref is not a 40-character commit ID")
PY

(cd docs && npm ci && npm run build)

echo "All checks passed."
