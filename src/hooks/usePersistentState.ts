import { useEffect, useState } from "react";
import { loadFromStorage, saveToStorage } from "../utils/storage";

export function usePersistentState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => loadFromStorage<T>(key, initialValue));

  useEffect(() => {
    saveToStorage(key, state);
  }, [key, state]);

  return [state, setState] as const;
}
