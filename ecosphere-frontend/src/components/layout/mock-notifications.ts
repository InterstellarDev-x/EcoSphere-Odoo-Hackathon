export interface NotificationPreview {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

export const RECENT_NOTIFICATIONS: NotificationPreview[] = [
  {
    id: "n1",
    title: "Critical compliance gap detected",
    description: "Supply Chain audit flagged 3 unresolved items.",
    timestamp: "12m ago",
    read: false,
  },
  {
    id: "n2",
    title: "Q3 ESG report ready for review",
    description: "Auto-generated report is awaiting your sign-off.",
    timestamp: "1h ago",
    read: false,
  },
  {
    id: "n3",
    title: "New badge unlocked: Carbon Champion",
    description: "You reduced emissions by 12% this quarter.",
    timestamp: "3h ago",
    read: true,
  },
];
