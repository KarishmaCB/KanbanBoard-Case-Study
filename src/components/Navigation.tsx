import React from "react";
import { NavLink } from "react-router-dom";

const Navigation: React.FC = () => (
  <nav className="p-4 bg-white dark:bg-gray-800">
    <NavLink
      to="/board"
      className={({ isActive }) =>
        isActive
          ? "font-bold underline mr-4 dark:text-white"
          : "mr-4 dark:text-white"
      }
    >
      Board
    </NavLink>
    <NavLink
      to="/settings"
      className={({ isActive }) =>
        isActive ? "font-bold underline dark:text-white" : "dark:text-white"
      }
    >
      Settings
    </NavLink>
  </nav>
);

export default Navigation;
