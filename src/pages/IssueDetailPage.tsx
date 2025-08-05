import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useIssueStore } from "../stores/issueStore";
import { useUserStore } from "../stores/userStore";
import Spinner from "../components/Spinner";
import ErrorToast from "../components/ErrorToast";
import UndoToast from "../components/UndoToast";
import IssueDetailComponent from "../components/IssueDetailComponent";

const IssueDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const issues = useIssueStore((s) => s.issues);
  const loading = useIssueStore((s) => s.loading);
  const error = useIssueStore((s) => s.error);
  const moveIssue = useIssueStore((s) => s.moveIssue);

  const isAdmin = useUserStore((s) => s.currentUser.role === "admin");

  const issue = issues.find((i) => i.id === id);

  useEffect(() => {
    if (!id) return;
    const rec: string[] = JSON.parse(localStorage.getItem("recent") || "[]");
    const updated = [id, ...rec.filter((x) => x !== id)].slice(0, 5);
    localStorage.setItem("recent", JSON.stringify(updated));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <div className="p-4 text-red-600">Error: {error}</div>;

  if (!issue) {
    return (
      <div className="p-4">No issue found with ID &ldquo;{id}&rdquo;.</div>
    );
  }

  const handleResolve = () => {
    moveIssue(issue.id, issue.status === "Done" ? "Backlog" : "Done");
    navigate("/board");
  };

  return (
    <>
      <ErrorToast />
      <IssueDetailComponent
        issue={issue}
        onResolve={handleResolve}
        isAdmin={isAdmin}
      />
      <UndoToast />
    </>
  );
};

export default IssueDetailPage;
