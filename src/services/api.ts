import { Issue } from "../types/index";

export const fetchIssues = (): Promise<Issue[]> =>
  new Promise((res) =>
    setTimeout(
      () =>
        import("../data/issues.json").then((m) =>
          res(
            m.default.map((issue: any) => ({
              ...issue,
              status: issue.status as Issue["status"],
            }))
          )
        ),
      500
    )
  );

export const updateIssueStatus = (
  id: string,
  status: Issue["status"]
): Promise<Issue> =>
  new Promise((res, rej) =>
    setTimeout(() => {
      Math.random() < 0.9
        ? res({ id, status } as Issue)
        : rej(new Error("Update failed"));
    }, 500)
  );
