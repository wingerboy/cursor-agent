# Coding Agent Architecture — Persistent Memory & Repo Profile

## RepoProfile Schema (JSON)
```json
{
  "repo": "string",
  "languages": ["ts", "py"],
  "build": {"cmd": "string"},
  "test": {"cmd": "string"},
  "conventions": {"naming": "string", "format": "string"},
  "directories": {"src": "path", "tests": "path"},
  "hotspots": [{"path": "string", "changes": 12}],
  "risk": {"threshold": 0.7}
}
```

## Usage
- Bias search/planning; select impacted tests; warn on hotspot edits

## Persistence
- Stored per repo; updated after successful tasks; opt-in toggle
