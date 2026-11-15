/** Year and month, like "2024-08". */
export type YearMonth = `${number}-${number}`;

export interface ExperienceData {
  id: string;
  role: string;
  company: string;
  start: YearMonth;
  /** Leave out while the role is current. */
  end?: YearMonth;
  /** A short paragraph in plain words. The CV carries the detailed bullets. */
  description: string;
  stack: string[];
  companyUrl?: string;
  isCurrent?: boolean;
}
