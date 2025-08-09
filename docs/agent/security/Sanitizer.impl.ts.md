```ts
export function redactSecrets(s: string): string {
  return s
    .replace(/AKIA[0-9A-Z]{16}/g, '[REDACTED]')
    .replace(/(api[_-]?key\s*[:=]\s*)[A-Za-z0-9-_]{8,}/gi, '$1[REDACTED]')
    .replace(/(token\s*[:=]\s*)[A-Za-z0-9-_]{8,}/gi, '$1[REDACTED]');
}
```