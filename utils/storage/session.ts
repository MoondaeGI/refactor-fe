const createStorage = (getStore: () => Storage | null) => ({
  get<T>(key: string): T | null {
    try {
      const raw = getStore()?.getItem(key);
      return raw != null ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },
  set(key: string, value: unknown): void {
    try {
      getStore()?.setItem(key, JSON.stringify(value));
    } catch {}
  },
  remove(key: string): void {
    getStore()?.removeItem(key);
  },
});

const isBrowser = typeof window !== 'undefined';

export const session = createStorage(() => (isBrowser ? window.sessionStorage : null));
export const local = createStorage(() => (isBrowser ? window.localStorage : null));
