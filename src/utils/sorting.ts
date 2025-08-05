import { Issue } from "../types/index";

const PRIORITY_WEIGHT: Record<Issue["priority"], number> = {
  high: 3,
  medium: 2,
  low: 1,
};

function computeScore(issue: Issue, now: Date): number {
  const sevTerm = issue.severity * 10;

  const priTerm = PRIORITY_WEIGHT[issue.priority] ?? 0;

  const createdMs = new Date(issue.createdAt).getTime();
  const daysSince = Math.floor(
    (now.getTime() - createdMs) / (1000 * 60 * 60 * 24)
  );

  return sevTerm + priTerm - daysSince;
}

export function sortIssues(issues: Issue[]): Issue[] {
  const now = new Date();
  return [...issues].sort((a, b) => {
    const sa = computeScore(a, now);
    const sb = computeScore(b, now);

    if (sb !== sa) {
      return sb - sa;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}
