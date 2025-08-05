import React from "react";
import { Issue } from "../types/index";

interface Props {
  issue: Issue;
  onResolve: () => void;
  isAdmin: boolean;
}

const IssueDetailComponent: React.FC<Props> = ({
  issue,
  onResolve,
  isAdmin,
}) => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
    <main
      className={`
        mx-auto my-6 max-w-4xl p-6
        bg-white dark:bg-gray-800
        rounded-lg shadow
        space-y-4
      `}
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {issue.title}
      </h2>

      <div className="space-y-1 text-gray-700 dark:text-gray-300">
        <p>
          <strong className="font-medium">Status:</strong> {issue.status}
        </p>
        <p>
          <strong className="font-medium">Severity:</strong> {issue.severity}
        </p>
        <p>
          <strong className="font-medium">Tags:</strong> {issue.tags.join(", ")}
        </p>
        <p>
          <strong className="font-medium">Created:</strong>{" "}
          {new Date(issue.createdAt).toLocaleString()}
        </p>
      </div>

      {isAdmin && issue.status !== "Done" && (
        <button
          onClick={onResolve}
          className="
            px-4 py-2 rounded
            bg-blue-600 text-white
            hover:bg-blue-700
          "
        >
          Mark as Resolved
        </button>
      )}
    </main>
  </div>
);

export default React.memo(IssueDetailComponent);
