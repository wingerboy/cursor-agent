// File: agent/memory/Cache.ts

## Purpose
TTL cache for tool results (e.g., repeated reads/searches).

## Public API (TypeScript)
```ts
export class Cache<V = any> {
  constructor(limit: number, ttlMs: number);
  get(key: string): V | undefined;
  set(key: string, value: V): void;
  has(key: string): boolean;
  purgeExpired(): void;
}
```
