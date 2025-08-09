export class Logger {
    info(e, d) { console.log('[info]', e, d ?? ''); }
    warn(e, d) { console.warn('[warn]', e, d ?? ''); }
    error(e, d) { console.error('[error]', e, d ?? ''); }
}
