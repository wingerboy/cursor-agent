# Security ACL — Formal Rules

## Paths
- allow: `^\./(src|lib|tests|docs|scripts)(/|$)`
- deny: `(^|/)\.\.(?:/|$)` (path traversal)

## Shell
- deny patterns: /\b(watch|tail\s+-f|npm\s+run\s+dev)\b/; /\&/; interactive flags
- allow only commands used by build/test/git/gh as per config

## Secrets
- block commit if diff matches: /(AKIA[0-9A-Z]{16})|("?api[_-]?key"?\s*[:=])/
