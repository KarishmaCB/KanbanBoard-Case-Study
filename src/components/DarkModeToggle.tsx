import React from "react";
import { useUIStore } from "../stores/uiStore";

interface Props {
  ["aria-label"]: string;
}

const DarkModeToggle: React.FC<Props> = ({ ["aria-label"]: ariaLabel }) => {
  const darkMode = useUIStore((s: any) => s.darkMode);
  const toggle = useUIStore((s: any) => s.toggleDarkMode);

  return (
    <button
      onClick={toggle}
      aria-label={ariaLabel}
      className="p-2 border rounded dark:text-white"
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
};

export default React.memo(DarkModeToggle);
