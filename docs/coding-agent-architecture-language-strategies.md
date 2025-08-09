# Coding Agent Architecture — Language-Specific Edit Strategies

## TypeScript/JavaScript
- Prefer import-safe edits; maintain export contracts
- Update references via symbol search (future AST engine)

## Python
- Respect module/package layouts; avoid implicit top-level side effects
- Keep type hints coherent when present; run static checks if configured

## Java
- Update imports and package names consistently; ensure build passes (maven/gradle)

## Go
- Keep package boundaries; run `go build` if available; manage module replace rules

## Cross-language Rules
- Early return and guard clauses for control-flow changes
- Avoid deep nesting; keep function names verbs, variables nouns; long lines wrapped
