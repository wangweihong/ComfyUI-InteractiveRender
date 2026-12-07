# Development Plan

Scope: user plan Phase 0–4 first milestone; Phase 5 is deferred. Each gate must pass before proceeding. Status vocabulary: TODO, IN_PROGRESS, IMPLEMENTED, VERIFIED, BLOCKED.

## P4.5 quality correction (active, before any further feature work)

Follow [the supplied repair plan](render-quality-plan.md), FIX-00 through FIX-10 in order. Functional Phase 0–4 gates do **not** certify photographic or holographic visual quality. No dependent shader/renderer repair starts until FIX-00 has its real-material comparison gate.

User clarification on 2026-12-07: use the **installed ComfyUI-HoloCard renderer** as the primary quality reference, with LerSent001/holo-card pinned at `9d2b79997c2cb97453777ea6225b369e747cb1ce` as the supplemental algorithm reference. The installed renderer uses actual Z planes and one perspective camera; the upstream renderer uses UV parallax. These must not be conflated. The installed package has no Git metadata, so record exact source SHA256 instead of inventing a commit.

Reuse the existing `qwen2.1 i2i 闪卡素材_VLM自适应_透明修复与尺寸控制.json` workflow and its unchanged `custom-qwen2.1-i2i-turbo` subgraph to produce missing portrait materials. Workflow instances/parameters may change; existing third-party node implementations remain untouched. Preserve each repair's evidence, failed checks and independent commit. See [quality progress](render-quality-progress.md).

Subsequent user direction: **defer the human-photography/VLM branch** and continue the already working anime, game-style and realistic-style illustrations. This changes FIX-00's immediate fixture categories; human photography stays explicitly unverified. Use **Chromium only** for the active repair pass; do not repeat Firefox checks. Keep source-resolution limitations visible for the final workflow/quality gate.

0. Research upstream/local environment, run original demo, minimum custom node + Canvas + shared renderer in offline HTML.
1. Standalone schema-driven SDK: loading, ordered alpha composition, transforms, input, parallax, disposal; gate five arbitrary layers.
2. Pure Python layer/scene nodes, immutable branches, persistent asset references, node preview, offline HTML/package exports, GUI workflows/API execution.
3. Per-layer holographic masks/contours, blend modes, scene Bloom, optional card presentation/input adapters. Gate seven layers and masked optical effects.
4. Shared sequence source, angle/time drivers, flip/crossfade/stripe, synchronized masks, memory budget. Gate three-frame costume and shared sixteen-frame angle/time examples.

Use pytest, Vitest and appropriate browser tests. The active P4.5 user-directed pass uses Chromium only; historical Firefox checks do not require a rerun. Real mobile sensors/Safari must remain unverified without devices. Do not claim support from implementation alone. Record tests, performance methodology and limitations in progress.md.
