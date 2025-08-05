import React, { useState, useEffect } from "react";
import { useUIStore } from "../stores/uiStore";
import { useIssueStore } from "../stores/issueStore";

const SettingsPage: React.FC = () => {
  const darkMode = useUIStore((s) => s.darkMode);
  const toggleDarkMode = useUIStore((s) => s.toggleDarkMode);
  const pollInterval = useUIStore((s) => s.pollInterval);
  const setPollInterval = useUIStore((s) => s.setPollInterval);
  const fetchIssues = useIssueStore((s) => s.fetchIssues);
  const setLastSync = useUIStore((s) => s.setLastSync);
  const setError = useUIStore((s) => s.setError);

  const [intervalInput, setIntervalInput] = useState<string>(
    pollInterval.toString()
  );
  useEffect(() => {
    setIntervalInput(pollInterval.toString());
  }, [pollInterval]);

  const commitInterval = () => {
    const v = Number(intervalInput);
    if (!Number.isNaN(v) && v > 0) {
      setPollInterval(v);
    } else {
      setIntervalInput(pollInterval.toString());
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main
        className="mx-auto my-6 max-w-4xl p-6
                       bg-white dark:bg-gray-800"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h2>

        <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-300">
          <span className="font-medium">Dark Mode:</span>
          <button
            onClick={toggleDarkMode}
            className="
              px-4 py-2 rounded
              bg-gray-200 dark:bg-gray-700
              text-gray-800 dark:text-gray-200
              hover:bg-gray-300 dark:hover:bg-gray-600
            "
          >
            {darkMode ? "On" : "Off"}
          </button>
        </div>

        <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-300">
          <label htmlFor="poll-interval" className="font-medium">
            Polling Interval (seconds):
          </label>
          <input
            id="poll-interval"
            type="text"
            value={intervalInput}
            onChange={(e) => setIntervalInput(e.target.value)}
            onBlur={commitInterval}
            placeholder="e.g. 5"
            className="
              w-20 px-3 py-2 border border-gray-300 rounded
              dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100
            "
          />
          <small className="text-sm text-gray-500 dark:text-gray-400">
            (Leave blank to cancel)
          </small>
        </div>

        <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-300">
          <span className="font-medium">Last Sync:</span>
          <button
            onClick={async () => {
              try {
                await fetchIssues();
                setLastSync(new Date().toLocaleTimeString());
              } catch (e: any) {
                setError(e.message);
              }
            }}
            className="
              px-4 py-2 rounded
              bg-blue-600 text-white
              hover:bg-blue-700
            "
          >
            Refresh Now
          </button>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
