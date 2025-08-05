import { useEffect } from "react";
import { useIssueStore } from "../stores/issueStore";
import { useUIStore } from "../stores/uiStore";

export function usePolling() {
  const fetchIssues = useIssueStore((s) => s.fetchIssues);
  const setLastSync = useUIStore((s) => s.setLastSync);
  const setError = useUIStore((s) => s.setError);
  const intervalSec = useUIStore((s) => s.pollInterval);
  const intervalMs = intervalSec * 1000;

  useEffect(() => {
    console.log(`[usePolling] starting: interval = ${intervalSec}s`);

    fetchIssues().catch((e) => {
      console.error("[usePolling] initial fetch error:", e);
      setError(e.message);
    });

    const id = setInterval(async () => {
      console.log(`[usePolling] tick @ ${new Date().toLocaleTimeString()}`);

      try {
        await fetchIssues();
        setLastSync(new Date().toLocaleTimeString());
      } catch (e: any) {
        console.error("[usePolling] error on fetch:", e);
        setError(e.message);
      }
    }, intervalMs);

    return () => {
      console.log("[usePolling] cleaning up interval");
      clearInterval(id);
    };
  }, [fetchIssues, setLastSync, setError, intervalMs, intervalSec]);
}
