import React, { useState, useCallback, useMemo } from "react";
import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useIssueStore } from "../stores/issueStore";
import { useUserStore } from "../stores/userStore";
import { usePolling } from "../hooks/usePolling";
import { sortIssues } from "../utils/sorting";

import StatsBar from "../components/StatsBar";
import BoardComponent from "../components/BoardComponent";
import Card from "../components/Card";
import Spinner from "../components/Spinner";
import ErrorToast from "../components/ErrorToast";
import UndoToast from "../components/UndoToast";

import { Issue } from "../types/index";

const STATUSES: Issue["status"][] = ["Backlog", "In Progress", "Done"];

const BoardPage: React.FC = () => {
  const issues = useIssueStore((s) => s.issues);
  const loading = useIssueStore((s) => s.loading);
  const error = useIssueStore((s) => s.error);
  const moveIssue = useIssueStore((s) => s.moveIssue);

  const isAdmin = useUserStore((s) => s.currentUser.role === "admin");

  usePolling();

  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState<number | "">("");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("");

  const assignees = useMemo(
    () =>
      Array.from(
        new Set(issues.map((i) => i.assignee).filter(Boolean))
      ) as string[],
    [issues]
  );

  const filteredAndSorted = useMemo(() => {
    let list = issues;

    if (searchTerm) {
      const t = searchTerm.toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(t) ||
          i.tags.some((tag) => tag.toLowerCase().includes(t))
      );
    }
    if (severityFilter !== "") {
      list = list.filter((i) => i.severity === severityFilter);
    }
    if (assigneeFilter) {
      list = list.filter((i) => i.assignee === assigneeFilter);
    }

    return sortIssues(list);
  }, [issues, searchTerm, severityFilter, assigneeFilter]);

  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragStart = useCallback(({ active }: DragStartEvent) => {
    setActiveId(active.id as string);
  }, []);

  const handleDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      setActiveId(null);
      if (over && active.id !== over.id) {
        moveIssue(active.id as string, over.id as Issue["status"]);
      }
    },
    [moveIssue]
  );

  if (loading) return <Spinner />;
  if (error)
    return (
      <div className="p-4 text-red-600">Error loading issues: {error}</div>
    );

  return (
    <>
      <ErrorToast />
      <StatsBar />

      <div
        className="
          sticky top-0 z-20
          p-4 flex space-x-4 items-center
          bg-white dark:bg-gray-800
          border-b border-gray-200 dark:border-gray-700
        "
      >
        <input
          type="text"
          placeholder="Search title or tags…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="
            flex-1 border border-gray-300 px-3 py-2
            dark:bg-gray-700 dark:border-gray-600
            dark:placeholder-gray-400 dark:text-gray-100
          "
        />

        <select
          value={severityFilter}
          onChange={(e) =>
            setSeverityFilter(
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
          className="
            border border-gray-300 px-3 py-2
            dark:bg-gray-700 dark:border-gray-600
            dark:text-gray-100
          "
        >
          <option value="">All Severities</option>
          {[1, 2, 3, 4, 5].map((sv) => (
            <option key={sv} value={sv}>
              Severity {sv}
            </option>
          ))}
        </select>

        <select
          value={assigneeFilter}
          onChange={(e) => setAssigneeFilter(e.target.value)}
          className="
            border border-gray-300 px-3 py-2
            dark:bg-gray-700 dark:border-gray-600
            dark:text-gray-100
          "
        >
          <option value="">All Assignees</option>
          {assignees.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <BoardComponent
          statuses={STATUSES}
          issues={filteredAndSorted}
          activeId={activeId}
          onMove={(id, status) => moveIssue(id, status)}
        />

        <DragOverlay dropAnimation={null}>
          {activeId ? (
            <Card
              issue={issues.find((i) => i.id === activeId)!}
              isAdmin={isAdmin}
              loading={false}
              isOverlay
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      <UndoToast />
    </>
  );
};

export default BoardPage;
