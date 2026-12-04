import { useEffect, useState } from "react";

/**
 * Estado persistido en localStorage. Si el almacenamiento no está disponible
 * (modo privado, cuota llena, etc.) cae al valor inicial sin romper la app.
 */
export function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignorar: el playground sigue funcionando sin persistencia.
    }
  }, [key, value]);

  return [value, setValue];
}
