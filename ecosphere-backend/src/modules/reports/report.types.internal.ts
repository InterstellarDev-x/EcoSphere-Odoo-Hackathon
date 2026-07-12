import type { ReportFilters } from "../../types/report.types.ts";

export interface ReportColumn {
  key: string;
  label: string;
}

export interface ReportResult {
  title: string;
  generatedAt: Date;
  filters: ReportFilters;
  summary: Record<string, number | string>;
  columns: ReportColumn[];
  rows: Array<Record<string, unknown>>;
}
