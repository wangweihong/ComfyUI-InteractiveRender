#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${IR_COMFY_URL:?Set IR_COMFY_URL to the real local ComfyUI URL for full acceptance}"
IR_PYTHON=${IR_PYTHON:-python3}
export IR_PYTHON
mkdir -p .local
ir_test_server_pid=''
if ! curl -fsS http://127.0.0.1:8799/ >/dev/null; then
  "$IR_PYTHON" -m http.server 8799 --bind 127.0.0.1 > .local/test-http.log 2>&1 &
  ir_test_server_pid=$!
fi
trap 'if [[ -n "$ir_test_server_pid" ]]; then kill "$ir_test_server_pid" 2>/dev/null || true; fi' EXIT
npm run typecheck
npm run build
"$IR_PYTHON" scripts/phase0-fixtures.py
npm test
"$IR_PYTHON" -m pytest -q
npx playwright test
