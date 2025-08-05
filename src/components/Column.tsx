import React from "react";
import { FixedSizeList as List } from "react-window";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Issue } from "../types/index";
import { useIssueStore } from "../stores/issueStore";
import { useUserStore } from "../stores/userStore";
import Card from "./Card";

interface Props {
  status: Issue["status"];
  issues: Issue[];
  onMove: (id: string) => void;
  activeId: string | null;
}

const Column: React.FC<Props> = ({ status, issues, onMove, activeId }) => {
  const { setNodeRef: setDroppableRef, isOver } = useDroppable({ id: status });

  const updatingIds = useIssueStore((s) => s.updatingIds);

  const isAdmin = useUserStore((s) => s.currentUser.role === "admin");

  const Row: React.FC<{ index: number; style: React.CSSProperties }> = ({
    index,
    style,
  }) => {
    const issue = issues[index];
    const loading = updatingIds.includes(issue.id);

    const {
      attributes,
      listeners,
      setNodeRef: setDraggableRef,
      transform,
      isDragging,
    } = useDraggable({ id: issue.id });

    const draggableStyle: React.CSSProperties = {
      ...style,
      transform: transform ? CSS.Transform.toString(transform) : undefined,
      transition: isDragging ? undefined : "transform 200ms ease",
      zIndex: isDragging ? 999 : undefined,
    };

    if (issue.id === activeId) {
      return <div style={style} />;
    }

    return (
      <div style={draggableStyle} className="relative">
        {isAdmin && (
          <div
            ref={setDraggableRef}
            {...attributes}
            {...listeners}
            className="
              absolute top-2 right-2
              cursor-grab p-1
              hover:bg-gray-200 dark:hover:bg-gray-600
              rounded
              text-gray-600 dark:text-gray-200
            "
          >
            ☰
          </div>
        )}

        <Card issue={issue} isAdmin={isAdmin} loading={loading} />
      </div>
    );
  };

  return (
    <div
      ref={setDroppableRef}
      className={`
        p-4 rounded-lg
        bg-gray-50 dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        ${isOver ? "bg-blue-100 dark:bg-blue-900" : ""}
      `}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold uppercase text-gray-600 dark:text-gray-200">
          {status}
        </h3>
        <span className="text-xs text-gray-500">{issues.length}</span>
      </div>

      <List height={600} itemCount={issues.length} itemSize={144} width="100%">
        {Row}
      </List>
    </div>
  );
};

export default React.memo(Column);
