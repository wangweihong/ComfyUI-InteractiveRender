#!/usr/bin/env bash
set -euo pipefail
container=${IR_CONTAINER:-comfyui-test-cu130-megapak-pt211}
# Install only runtime files; never copy node_modules or change ComfyUI core.
docker exec "$container" rm -rf /root/ComfyUI/custom_nodes/ComfyUI-InteractiveRender/web
for file in __init__.py nodes scene spec exporters web requirements.txt LICENSE THIRD_PARTY_NOTICES.md third_party; do
  docker cp "$file" "$container:/root/ComfyUI/custom_nodes/ComfyUI-InteractiveRender/"
done
docker exec "$container" mkdir -p /root/ComfyUI/input/interactive-render
docker cp examples/assets/. "$container:/root/ComfyUI/input/interactive-render/"
