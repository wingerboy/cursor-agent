# AST-Aware Edit Engine — Contract

## Interfaces (TS)
```ts
export type Language = "ts" | "js" | "py" | "java" | "go";

export interface ProposedEdit {
  file: string;
  language: Language;
  selector: NodeSelector;   // where to apply
  operation: EditOperation; // what to do
  preconditions?: Precondition[]; // must hold before edit
  postconditions?: Postcondition[]; // must hold after edit
}

export interface NodeSelector {
  kind: "symbol" | "astPath" | "regex";
  symbol?: string;           // e.g., function name
  astPath?: string;          // e.g., FunctionDecl[name=foo]/Body
  regex?: string;            // fallback textual
}

export type EditOperation =
  | { kind: "rename"; newName: string }
  | { kind: "insert"; snippet: string; position: "before" | "after" | "insideStart" | "insideEnd" }
  | { kind: "replace"; snippet: string }
  | { kind: "delete" };

export interface EditResult {
  ok: boolean;
  messages?: string[];
  diff?: string; // unified diff
}
```

## Invariants
- Preserve imports/exports; update references where possible
- Keep formatting; avoid unrelated churn
- Idempotent re-run: applying same ProposedEdit twice yields same file

## Language Notes
- TS/JS: update import specifiers; run type-check if configured
- Python: respect indentation and docstrings; avoid top-level side effects
- Java: update package/import; ensure build tool picks changes
- Go: maintain gofmt conventions; module awareness

## JSON Schema
见 `docs/schemas/editengine.schema.json`。
