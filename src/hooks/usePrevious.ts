import { useRef, useEffect } from 'react';

/**
 * Captures the previous render's value of any state or prop.
 * The ref updates *after* the render — so during render you always
 * have the value from the render before this one.
 *
 * @example
 * const prevCount = usePrevious(count);
 * // prevCount is undefined on first render, then lags one step behind count
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
