import { Leaf, Gavel, Users } from "lucide-react";

export const REPORT_TEMPLATES = [
  { value: "csrd", label: "CSRD Disclosure" },
  { value: "gri", label: "GRI Standards Report" },
  { value: "board", label: "Board ESG Briefing" },
  { value: "custom", label: "Custom Report" },
];

export const DEPARTMENT_TAGS = ["Operations", "Supply Chain", "Human Resources", "Finance & Legal", "R&D"];

export const ESG_PILLARS = [
  { id: "environmental", label: "Environmental" },
  { id: "social", label: "Social" },
  { id: "governance", label: "Governance" },
];

export const PREVIEW_KPIS = [
  { icon: Leaf, label: "Environmental Score", value: "88", accent: "primary" as const },
  { icon: Users, label: "Social Score", value: "79", accent: "secondary" as const },
  { icon: Gavel, label: "Governance Score", value: "91", accent: "tertiary" as const },
];

export const PREVIEW_TREND = [
  { quarter: "Q4 '25", score: 76 },
  { quarter: "Q1 '26", score: 79 },
  { quarter: "Q2 '26", score: 82 },
  { quarter: "Q3 '26", score: 84 },
];

export type PreviewRowStatus = "On Track" | "Reviewing" | "Critical";

export interface PreviewRow {
  id: string;
  metric: string;
  department: string;
  status: PreviewRowStatus;
  value: string;
}

export const PREVIEW_ROWS: PreviewRow[] = [
  { id: "r1", metric: "Scope 1 & 2 Emissions", department: "Operations", status: "On Track", value: "-12.4%" },
  { id: "r2", metric: "Supplier Code of Conduct", department: "Supply Chain", status: "Reviewing", value: "86%" },
  { id: "r3", metric: "Pay Equity Ratio", department: "Human Resources", status: "On Track", value: "0.98" },
  { id: "r4", metric: "Board Independence", department: "Finance & Legal", status: "Critical", value: "62%" },
];
