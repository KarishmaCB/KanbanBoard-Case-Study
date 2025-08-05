import React, { useState } from "react";
import DarkModeToggle from "./DarkModeToggle";

const AVATAR_URLS = [
  "https://i.pravatar.cc/32?img=1",
  "https://i.pravatar.cc/32?img=2",
  "https://i.pravatar.cc/32?img=3",
  "https://i.pravatar.cc/32?img=4",
];

export const BoardHeader: React.FC = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      {" "}
      <div>
        <div className="text-sm text-gray-500">Projects / Beyond Gravity</div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Board
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <svg
            className="absolute inset-y-0 left-3 w-5 h-5 text-gray-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path fillRule="evenodd" d="M...Z" clipRule="evenodd" />
          </svg>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none"
          />
        </div>
        <div className="flex -space-x-2">
          {AVATAR_URLS.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="avatar"
              className="w-8 h-8 rounded-full border-2 border-white"
            />
          ))}
          <div className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full border-2 border-white text-xs font-medium">
            +3
          </div>
        </div>
        <DarkModeToggle aria-label="Toggle dark mode" />
      </div>
    </div>
  );
};
