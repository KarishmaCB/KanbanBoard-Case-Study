import React, { useEffect, useState } from "react";
import { useIssueStore } from "../stores/issueStore";

const UndoToast: React.FC = () => {
  const lastAction = useIssueStore((s) => s.lastAction);
  const undo = useIssueStore((s) => s.undo);
  const clear = useIssueStore((s) => s.clearLastAction);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (lastAction) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        clear();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [lastAction, clear]);

  if (!visible) return null;

  return (
    <div
      className="
        fixed bottom-16 right-4
        bg-gray-800 text-white p-4 rounded shadow-lg
        flex items-center space-x-2
      "
    >
      <span>Change applied.</span>
      <button
        onClick={() => {
          undo();
          setVisible(false);
          clear();
        }}
        className="underline"
      >
        Undo
      </button>
    </div>
  );
};

export default React.memo(UndoToast);
