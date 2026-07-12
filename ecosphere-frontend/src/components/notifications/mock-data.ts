import { AlertTriangle, Clock, Trophy, ShieldAlert, FileText, Users, Leaf } from "lucide-react";

export const NOTIFICATION_QUICK_STATS = {
  critical: 3,
  pending: 12,
};

export type NotificationCategory = "Compliance" | "Reports" | "Gamification" | "Social" | "Environmental";

export interface NotificationItem {
  id: string;
  icon: typeof AlertTriangle;
  title: string;
  description: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
}

export const NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", icon: ShieldAlert, title: "Critical compliance gap detected", description: "Supply Chain audit flagged 3 unresolved items requiring immediate review.", category: "Compliance", timestamp: "12m ago", read: false },
  { id: "n2", icon: FileText, title: "Q3 ESG report ready for review", description: "Auto-generated CSRD disclosure draft is awaiting your sign-off.", category: "Reports", timestamp: "1h ago", read: false },
  { id: "n3", icon: Trophy, title: "New badge unlocked: Carbon Champion", description: "You reduced emissions by 12% this quarter.", category: "Gamification", timestamp: "3h ago", read: false },
  { id: "n4", icon: Users, title: "Volunteering activity pending approval", description: "Coastal cleanup submission from Priya Nair needs sign-off.", category: "Social", timestamp: "5h ago", read: true },
  { id: "n5", icon: AlertTriangle, title: "Policy acknowledgement deadline approaching", description: "142 employees have not yet signed the updated code of conduct.", category: "Compliance", timestamp: "Yesterday", read: true },
  { id: "n6", icon: Leaf, title: "Emissions target milestone reached", description: "Operations department hit 80% of its annual reduction goal.", category: "Environmental", timestamp: "Yesterday", read: true },
  { id: "n7", icon: Clock, title: "Audit window closing soon", description: "Tier 1 supplier audits close in 5 days.", category: "Compliance", timestamp: "2 days ago", read: true },
  { id: "n8", icon: FileText, title: "Board briefing deck generated", description: "Quarterly governance review deck is ready to download.", category: "Reports", timestamp: "3 days ago", read: true },
  { id: "n9", icon: Trophy, title: "You reached #3 on the leaderboard", description: "14,250 XP — 2,750 XP to the next rank.", category: "Gamification", timestamp: "4 days ago", read: true },
];

export const FILTERS = ["All Notifications", "Compliance", "Reports", "Gamification", "Social", "Environmental"] as const;
