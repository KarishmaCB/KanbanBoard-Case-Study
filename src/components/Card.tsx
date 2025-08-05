import React from "react";
import { Link } from "react-router-dom";
import { Issue } from "../types/index";
import { useIssueStore } from "../stores/issueStore";

export interface CardProps {
  issue: Issue;
  isAdmin: boolean;
  loading: boolean;
  isOverlay?: boolean;
}

const STATUS_ORDER: Issue["status"][] = ["Backlog", "In Progress", "Done"];

function getNextStatus(current: Issue["status"]): Issue["status"] {
  const idx = STATUS_ORDER.indexOf(current);
  return STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
}

const Card: React.FC<CardProps> = ({
  issue,
  isAdmin,
  loading,
  isOverlay = false,
}) => {
  const moveIssue = useIssueStore((s) => s.moveIssue);

  if (isOverlay) {
    return (
      <div className="p-4 bg-white rounded-lg shadow-lg w-64">
        <div className="font-bold text-gray-800 dark:text-gray-100">
          {issue.title}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-300 mt-1">
          Sev {issue.severity}
        </div>
      </div>
    );
  }

  return (
    <Link to={`/issue/${issue.id}`} className="block focus:outline-none">
      <div
        className="
         w-64
         p-4
         bg-white dark:bg-gray-700
         rounded-lg
         border border-gray-100 dark:border-gray-600
         shadow-sm dark:shadow-lg
       "
      >
        <div className="font-medium text-gray-800 dark:text-gray-100">
          {issue.title}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 mt-2">
          <span className="font-mono">{issue.id}</span>
          <span className="flex items-center space-x-2">
            <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded text-xs">
              Sev {issue.severity}
            </span>
            {issue.tags.map((tag) => (
              <span
                key={tag}
                className="px-1 py-0.5 bg-gray-200 dark:bg-gray-600 rounded text-xs"
              >
                {tag}
              </span>
            ))}
          </span>
        </div>

        {isAdmin && (
          <button
            onClick={(e) => {
              e.preventDefault();
              const next = getNextStatus(issue.status);
              moveIssue(issue.id, next);
            }}
            disabled={loading}
            className="
             text-blue-600 dark:text-blue-400
             hover:text-blue-400 dark:hover:text-blue-300
             text-xs underline
           "
          >
            {loading ? "Moving…" : `Move to ${getNextStatus(issue.status)}`}
          </button>
        )}
      </div>
    </Link>
  );
};

export default React.memo(Card);
