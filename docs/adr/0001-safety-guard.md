# ADR 0001 — Enforce Tool Safety Guard at Boundary

Context: Host provides powerful Shell; risks of long-lived/interactive commands.
Decision: All shell-like operations go through SafetyGuard with denylist and timeouts; raw grep/find/cat/ls are disallowed in favor of adapters.
Consequences: Slight overhead; significantly lower risk of hangs and workspace damage.
