import { sortIssues } from '../utils/sorting';
import { Issue } from '../types/index';

describe('sortIssues', () => {
  const now = new Date();

  function makeIssue(
    id: string,
    severity: number,
    priority: 'high' | 'medium' | 'low',
    createdOffsetDays: number
  ): Issue {
    return {
      id,
      title: `Issue ${id}`,
      tags: [],
      severity,
      priority,
      createdAt: new Date(now.getTime() - createdOffsetDays * 24 * 60 * 60 * 1000).toISOString(),
      status: 'Backlog',
    } as Issue;
  }

  it('orders by descending score (severity*10 + priorityWeight*5)', () => {
    const issues: Issue[] = [
      makeIssue('1', 1, 'low',    0),  
      makeIssue('2', 1, 'high',   0),  
      makeIssue('3', 2, 'medium', 0),  
    ];
    const sorted = sortIssues(issues);
    expect(sorted.map(i => i.id)).toEqual(['3', '2', '1']);
  });

  it('uses createdAt as tiebreaker when scores match (newer first)', () => {
    const oldIssue = makeIssue('old', 2, 'low', 2); 
    const newIssue = makeIssue('new', 2, 'low', 0); 
    const sorted = sortIssues([oldIssue, newIssue]);
    expect(sorted.map(i => i.id)).toEqual(['new', 'old']);
  });
});
