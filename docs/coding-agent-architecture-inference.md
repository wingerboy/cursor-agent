# Coding Agent Architecture — Model Routing, Cost & Latency

## Draft→Review Two-Pass (Future)
- Pass 1: fast model drafts plan/edits; Pass 2: stronger model reviews and amends

## Multi-Model Routing
- Route by task type: search/planning vs refactor/explanations
- Confidence thresholds and fallbacks

## Prompt Caching
- Cache deterministic prompts/answers keyed by repo+file+hash
- Invalidate on file change

## Cost Controls
- Hard cap per task; early stop with partial results if exceeded
- Prefer tools over generation where possible (e.g., Grep vs LLM search)

## Latency Controls
- Parallelize read/search; shard verification when safe
- Pre-warm frequent operations (future)
