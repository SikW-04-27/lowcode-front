import { useCallback, useRef } from "react";
import { debounce } from "./utils";

export default function useDebounce(fn: () => void, ms: number) {
  const fnRef = useRef<() => void>();
  fnRef.current = fn;

  const result = useCallback(debounce(fnRef.current, ms), []);
  return result;
}
