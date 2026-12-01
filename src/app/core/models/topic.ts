export interface Topic {
  /** URL segment used in the route, e.g. "a-fundamentals" */
  id: string;
  /** Display code, e.g. "A" */
  code: string;
  title: string;
  description: string;
  /** Path to the doc in the parent repo, for reference */
  doc?: string;
  status: 'done' | 'in-progress';
}
