import React from "react";
import Column from "./Column";
import RecentSidebar from "./RecentSidebar";
import { Issue, Status } from "../types/index";

interface Props {
  statuses: Status[];
  issues: Issue[];
  onMove: (id: string, status: Status) => void;
  activeId: string | null;
}

const BoardComponent: React.FC<Props> = ({
  statuses,
  issues,
  onMove,
  activeId,
}) => (
  <div className="flex">
    <RecentSidebar />
    <div className="flex-1 grid grid-cols-3 gap-4 dark:bg-gray-800">
      {statuses.map((status) => (
        <Column
          key={status}
          status={status}
          issues={issues.filter((i) => i.status === status)}
          onMove={(id) => onMove(id, status)}
          activeId={activeId}
        />
      ))}
    </div>
  </div>
);

export default React.memo(BoardComponent);
