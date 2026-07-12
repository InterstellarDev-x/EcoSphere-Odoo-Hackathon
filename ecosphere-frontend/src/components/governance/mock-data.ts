import { ShieldCheck, Gavel, AlertTriangle } from "lucide-react";

export const GOVERNANCE_KPIS = [
  { icon: ShieldCheck, label: "Policy Acknowledgements", value: "92.4", unit: "%", accent: "tertiary" as const, trend: { value: "+1.4%", direction: "up" as const }, progress: 92 },
  { icon: Gavel, label: "Active Controls", value: "142", accent: "tertiary" as const, trend: { value: "+6", direction: "up" as const } },
  { icon: AlertTriangle, label: "Critical Gaps", value: "3", accent: "gamification" as const, trend: { value: "-2", direction: "down" as const, positive: true } },
];

export const RISK_MATRIX = {
  rows: ["Very Likely", "Likely", "Possible", "Unlikely", "Rare"],
  columns: ["Negligible", "Minor", "Moderate", "Major", "Severe"],
  cells: [
    [{ value: 45, label: "Vendor concentration risk" }, { value: 60, label: "Data residency gaps" }, { value: 78, label: "Third-party breach exposure" }, { value: 88, label: "Regulatory non-compliance (EU)" }, { value: 92, label: "Systemic supply chain failure" }],
    [{ value: 30, label: "Policy drift" }, { value: 48, label: "Contractor onboarding delay" }, { value: 65, label: "Audit finding recurrence" }, { value: 80, label: "Board disclosure delay" }, { value: 85, label: "Whistleblower case backlog" }],
    [{ value: 20, label: "Training completion lag" }, { value: 35, label: "Minor labeling errors" }, { value: 52, label: "Emissions reporting variance" }, { value: 70, label: "Executive comp misalignment" }, { value: 76, label: "Cyber incident (contained)" }],
    [{ value: 12, label: "Documentation gaps" }, { value: 22, label: "Low-severity access issue" }, { value: 38, label: "Vendor SLA breach" }, { value: 55, label: "Conflict of interest flag" }, { value: 62, label: "Data retention violation" }],
    [{ value: 5, label: "Cosmetic policy typo" }, { value: 15, label: "Late internal memo" }, { value: 25, label: "Minor process deviation" }, { value: 40, label: "Localized control lapse" }, { value: 48, label: "Isolated access anomaly" }],
  ],
};

export type AuditStatus = "Scheduled" | "In Progress" | "Complete" | "Overdue";

export interface Audit {
  id: string;
  auditId: string;
  title: string;
  status: AuditStatus;
  date: string;
  progress: number;
}

export const AUDITS: Audit[] = [
  { id: "a1", auditId: "AUD-2026-014", title: "Supply Chain Tier 1 Compliance", status: "In Progress", date: "2026-07-28", progress: 62 },
  { id: "a2", auditId: "AUD-2026-013", title: "Data Privacy (GDPR) Review", status: "Scheduled", date: "2026-08-10", progress: 0 },
  { id: "a3", auditId: "AUD-2026-011", title: "Anti-Bribery & Corruption", status: "Overdue", date: "2026-06-30", progress: 40 },
  { id: "a4", auditId: "AUD-2026-009", title: "Board Diversity Disclosure", status: "Complete", date: "2026-05-15", progress: 100 },
  { id: "a5", auditId: "AUD-2026-007", title: "Executive Compensation Review", status: "Complete", date: "2026-04-02", progress: 100 },
];
