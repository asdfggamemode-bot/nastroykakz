import { useCallback, useEffect, useState } from "react";

/**
 * Хук-обёртка над localStorage с реактивной синхронизацией.
 * Автоматически сериализует JSON и слушает внешние изменения.
 */
export function useLocalStorage<T>(key: string, initial: T) {
  const read = useCallback((): T => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initial;
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  }, [key, initial]);

  const [value, setValue] = useState<T>(read);

  useEffect(() => {
    setValue(read());
  }, [read]);

  const write = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // quota exceeded — молча игнорируем
        }
        return resolved;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* noop */
    }
    setValue(initial);
  }, [key, initial]);

  return [value, write, reset] as const;
}

/** Синхронизация localStorage между вкладками */
export function useStorageSync<T>(key: string, onExternal: (v: T) => void) {
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key !== key || e.newValue === null) return;
      try {
        onExternal(JSON.parse(e.newValue) as T);
      } catch {
        /* noop */
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key, onExternal]);
}
