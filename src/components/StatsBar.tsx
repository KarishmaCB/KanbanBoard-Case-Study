import React from "react";
import { useIssueStore } from "../stores/issueStore";
import { useUIStore } from "../stores/uiStore";

const StatsBar: React.FC = React.memo(() => {
  const issues = useIssueStore((s) => s.issues);
  const lastSync = useUIStore((s) => s.lastSync);
  const fetchIssues = useIssueStore((s) => s.fetchIssues);
  const setLastSync = useUIStore((s) => s.setLastSync);
  const setError = useUIStore((s) => s.setError);

  const total = issues.length;
  const backlog = issues.filter((i) => i.status === "Backlog").length;
  const inProgress = issues.filter((i) => i.status === "In Progress").length;
  const done = issues.filter((i) => i.status === "Done").length;

  const handleRefresh = async () => {
    try {
      await fetchIssues();
      setLastSync(new Date().toLocaleTimeString());
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex space-x-6 text-sm text-gray-700 dark:text-gray-300">
        <div>Total: {total}</div>
        <div>Backlog: {backlog}</div>
        <div>In Progress: {inProgress}</div>
        <div>Done: {done}</div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-xs text-gray-500 dark:text-gray-400">
          Last sync: {lastSync || "—"}
        </div>
        <button
          onClick={handleRefresh}
          className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Refresh
        </button>
      </div>
    </div>
  );
});

export default StatsBar;
