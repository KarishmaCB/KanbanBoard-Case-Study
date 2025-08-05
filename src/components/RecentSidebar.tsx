import React from "react";
import { Link } from "react-router-dom";
import { useIssueStore } from "../stores/issueStore";
import { Issue } from "../types/index";

const RecentSidebar: React.FC = React.memo(() => {
  const issues = useIssueStore((s) => s.issues);

  const recentIds: string[] = JSON.parse(
    localStorage.getItem("recent") || "[]"
  );

  return (
    <aside className="w-1/4 hidden lg:flex lg:flex-col">
      <div
        className="
        bg-white dark:bg-gray-800
        flex-1 p-4 rounded-lg
        border border-gray-200 dark:border-gray-700
        shadow-sm dark:shadow-lg
        transform transition-transform duration-200
        hover:-translate-y-1 hover:shadow-md
      "
      >
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
          Recently Viewed
        </h3>
        <ul className="space-y-2">
          {recentIds.map((id) => {
            const issue = issues.find((i: Issue) => i.id === id);
            const title = issue ? issue.title : "Unknown Issue";

            return (
              <li key={id}>
                <Link
                  to={`/issue/${id}`}
                  className="flex items-center px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <span className="font-mono text-sm text-gray-600 dark:text-gray-400 w-8">
                    {id}
                  </span>
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    {title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
});

export default RecentSidebar;
