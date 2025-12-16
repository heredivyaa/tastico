import { useEffect, useRef } from "react";

export function usePolling(fn: () => Promise<any>, ms = 5000) {
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    let mounted = true;

    async function run() {
      try {
        await fn();
      } catch (e) {
        console.error("Polling fn error", e);
      }
      if (mounted) timerRef.current = window.setTimeout(run, ms);
    }

    run();

    return () => {
      mounted = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [fn, ms]);
}
