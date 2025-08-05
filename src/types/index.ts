export type Status = "Backlog" | "In Progress" | "Done";

export type Priority = "high" | "medium" | "low";

export interface Issue {
  id: string;
  title: string;
  tags: string[];
  severity: number;
  createdAt: string;
  status: Status;
  priority: Priority;
  userRank?: number;
  assignee?: string;
}

export interface User {
  id: string;
  name: string;
  role: "admin" | "contributor";
}
