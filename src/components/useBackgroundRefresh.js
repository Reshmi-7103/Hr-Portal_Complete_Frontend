import { useEffect, useRef } from "react";

// Refresh visible authenticated sections only; avoid overlapping background requests.
export default function useBackgroundRefresh(refresh, enabled = true) {
  const action = useRef(refresh);
  useEffect(() => { action.current = refresh; }, [refresh]);
  useEffect(() => {
    if (!enabled) return;
    let busy = false, stopped = false, last = 0;
    const run = async () => {
      if (stopped || busy || document.hidden || !localStorage.getItem("token") || Date.now() - last < 3000) return;
      busy = true;
      try { await action.current(); } catch { /* normal requests show errors; keep existing data offline */ }
      finally { busy = false; last = Date.now(); }
    };
    const interval = setInterval(run, 15000 + Math.floor(Math.random() * 5000));
    window.addEventListener("focus", run);
    document.addEventListener("visibilitychange", run);
    return () => { stopped = true; clearInterval(interval); window.removeEventListener("focus", run); document.removeEventListener("visibilitychange", run); };
  }, [enabled]);
}
