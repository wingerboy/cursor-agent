$(cat <<'EOF'
# Summary
- Add --dry-run flag to CLI; update docs

## Test plan
- [x] Build passes
- [x] Unit tests pass

## Risks & Rollback
- Limited to CLI parser; rollback by reverting src/cli.ts
EOF
)