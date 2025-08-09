# Coding Agent Architecture — Evaluation & Benchmarks

## Metrics
- Success rate (SR): tasks completed without manual fix
- Iterations: average edit cycles per task
- Latency: end-to-end and per-phase (p50/p95)
- Verification time: build vs tests breakdown
- Safety incidents: blocked dangerous ops

## Task Suite
- Refactor: rename/extract across files
- Bugfix: off-by-one, null checks, missing imports
- Feature: small API addition with tests
- Docs: update README and examples

## Method
- Fixed repos per language; seeded tasks with ground truth
- Red/green gates on regressions; A/B on planner/engine changes
