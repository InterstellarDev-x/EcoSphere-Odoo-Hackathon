import { Leaf, Users, Gavel, Cloud, Gauge } from "lucide-react";
import type { TimelineEvent } from "@/components/shared/timeline";

export const DASHBOARD_KPIS = [
  { icon: Gauge, label: "Overall ESG Score", value: "84.2", accent: "primary" as const, trend: { value: "+3.1%", direction: "up" as const }, progress: 84 },
  { icon: Leaf, label: "Environmental", value: "88", accent: "primary" as const, trend: { value: "+2.4%", direction: "up" as const }, progress: 88 },
  { icon: Users, label: "Social", value: "79", accent: "secondary" as const, trend: { value: "+1.2%", direction: "up" as const }, progress: 79 },
  { icon: Gavel, label: "Governance", value: "91", accent: "tertiary" as const, trend: { value: "-0.8%", direction: "down" as const }, progress: 91 },
  { icon: Cloud, label: "Carbon Saved", value: "1,240", unit: "t CO₂e", accent: "primary" as const, trend: { value: "+18%", direction: "up" as const } },
];

export const CARBON_TREND = [
  { month: "Feb", emissions: 420, target: 400 },
  { month: "Mar", emissions: 405, target: 395 },
  { month: "Apr", emissions: 388, target: 390 },
  { month: "May", emissions: 372, target: 385 },
  { month: "Jun", emissions: 350, target: 380 },
  { month: "Jul", emissions: 331, target: 375 },
];

export const DEPARTMENT_PERFORMANCE = [
  { department: "Operations", score: 92 },
  { department: "Supply Chain", score: 76 },
  { department: "Human Resources", score: 85 },
  { department: "Finance & Legal", score: 68 },
  { department: "R&D", score: 81 },
];

export const QUICK_ACTIONS = [
  { label: "Log Emission", icon: Cloud },
  { label: "Review Policies", icon: Gavel },
  { label: "Team Survey", icon: Users },
  { label: "Set Goals", icon: Leaf },
];

export const ACTIVITY_FEED: TimelineEvent[] = [
  { id: "a1", icon: Leaf, title: "Q3 emissions data submitted", description: "Operations team completed scope 1 & 2 reporting.", timestamp: "10:24 AM", accent: "primary" },
  { id: "a2", icon: Gavel, title: "Policy acknowledgement reminder sent", description: "142 employees pending sign-off.", timestamp: "9:02 AM", accent: "tertiary" },
  { id: "a3", icon: Users, title: "Volunteering activity approved", description: "Coastal cleanup — 24 participants.", timestamp: "Yesterday", accent: "secondary" },
];

export const UPCOMING_DEADLINES = [
  { day: "18", month: "JUL", title: "CSRD Disclosure Draft", subtitle: "Due to compliance team" },
  { day: "24", month: "JUL", title: "Board ESG Briefing", subtitle: "Quarterly governance review" },
  { day: "02", month: "AUG", title: "Supplier Audit Window Closes", subtitle: "Tier 1 suppliers" },
];
