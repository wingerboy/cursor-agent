export class EventBus {
    m = new Map();
    on(n, h) { if (!this.m.has(n))
        this.m.set(n, new Set()); this.m.get(n).add(h); }
    emit(n, p) { this.m.get(n)?.forEach(f => { try {
        f(p);
    }
    catch { } }); }
}
