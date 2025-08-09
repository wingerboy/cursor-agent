// File: agent/tools/ShellAdapter.examples.md

## Allowed
```sh
npm run build
pytest -q
mvn -q -DskipTests package
```

## Denied
```sh
watch ls
npm run dev
some-command &
```
