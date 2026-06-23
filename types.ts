
export enum Severity {
  CRITICAL = 'CRITICAL',
  MAJOR = 'MAJOR',
  MINOR = 'MINOR'
}

export interface AuditIssue {
  title: string;
  severity: Severity;
  recommendation: string;
  affectedElement: string;
}

export interface AuditReport {
  url: string;
  score: number;
  date: string;
  summary: string;
  issues: AuditIssue[];
}

export interface AppState {
  report: AuditReport | null;
  isLoading: boolean;
  error: string | null;
}
