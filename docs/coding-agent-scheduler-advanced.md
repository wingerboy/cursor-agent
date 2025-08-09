# Advanced Scheduler — Backpressure & Adaptation

## Policies
- Provider Health: track timeout/error rates per adapter; degrade concurrency on degradation
- Token Bucket: each provider has tokens; read ops consume 1; on error, refill slower
- Fairness: round-robin across providers within a batch

## State Machine (Text)
- healthy → degraded (on error rate > threshold for window W)
- degraded → healthy (on success streak S)

## Parameters (Defaults)
- window W = 50 calls; error threshold = 10%
- success streak S = 20; backoff factor = 0.5

## Telemetry
- Expose per-adapter p50/p95 latency, error rate, concurrency level
