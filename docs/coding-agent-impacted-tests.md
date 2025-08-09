# Impacted Tests Selection — Algorithm & Data Structures

## Goal
Reduce verification time by running only tests likely affected by the change.

## Data Structures
- DependencyGraph: directed graph G(V,E) where V = files/modules; E = imports/uses
- SymbolIndex: map symbol → defining file; references map file → symbols used
- CoverageMap (optional): file → set of tests that covered it historically

## Algorithm (Pseudocode)
```pseudo
selectImpacted(filesChanged, ctx):
  impacted = set(filesChanged)
  // propagate through reverse deps up to depth D
  for f in filesChanged:
    impacted |= reverseReachable(G, f, maxDepth=D)

  candidateTests = testsIn(impacted)
  if CoverageMap available:
    candidateTests |= union(CoverageMap[f] for f in impacted)

  return dedupe(candidateTests)
```

## Complexity
- Reverse reachability via BFS/DFS: O(V+E) worst-case; practical limit via depth D

## Fallbacks
- If graph unavailable: heuristic by directory proximity, filename patterns (`*test*`, `__tests__`)
- If nothing found: run smoke subset

## Integration
- Provide `TestSelector` in planner; gate commit on selected tests passing

## JSON Schema
见 `docs/schemas/test-selector.schema.json`。
