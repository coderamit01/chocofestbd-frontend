type Listener = () => void;

type PersistedStoreOptions<T> = {
  key: string;
  initial: T;
  persist: (keyof T)[];
};

export function createPersistedStore<T extends object>({ key, initial, persist }: PersistedStoreOptions<T>) {
  const listeners = new Set<Listener>();
  let state = initial;
  let loaded = false;

  const read = (): Partial<T> => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(key) ?? "{}") as Partial<T>;
      return Object.fromEntries(persist.filter((field) => field in stored).map((field) => [field, stored[field]])) as Partial<T>;
    } catch {
      return {};
    }
  };

  const write = () => {
    try {
      window.localStorage.setItem(key, JSON.stringify(Object.fromEntries(persist.map((field) => [field, state[field]]))));
    } catch {
      return;
    }
  };

  const emit = () => listeners.forEach((listener) => listener());

  const getState = () => {
    if (!loaded && typeof window !== "undefined") {
      state = { ...initial, ...read() };
      loaded = true;
    }
    return state;
  };

  const setState = (change: (current: T) => Partial<T>) => {
    state = { ...getState(), ...change(getState()) };
    write();
    emit();
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== key) return;
    state = { ...state, ...read() };
    emit();
  };

  const subscribe = (listener: Listener) => {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      if (!listeners.size) window.removeEventListener("storage", onStorage);
    };
  };

  return { getState, setState, subscribe, getServerState: () => initial };
}
