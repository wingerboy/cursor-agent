```ts
export class Logger {
  info(event: string, details?: any) { console.log(JSON.stringify({ level: 'info', event, details })); }
  warn(event: string, details?: any) { console.warn(JSON.stringify({ level: 'warn', event, details })); }
  error(event: string, details?: any) { console.error(JSON.stringify({ level: 'error', event, details })); }
  statusUpdate(text: string) { console.log(text); }
  summary(text: string) { console.log(text); }
}
```