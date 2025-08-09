# Coding Agent Architecture — Change Risk Scoring (Draft)

Score ∈ [0,1] = w1*size + w2*fanout + w3*churn + w4*hotspot + w5*complexity
- size: normalized lines/files touched
- fanout: dependency edges from changed symbols
- churn: recent change frequency in files
- hotspot: repo profile weight
- complexity: cyclomatic diff (future)

Gates
- score ≥ threshold → warn and request explicit confirmation (future)
- high-risk: enforce fuller test suite
