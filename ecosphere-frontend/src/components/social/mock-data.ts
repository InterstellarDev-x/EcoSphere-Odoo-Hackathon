import { Users, GraduationCap, Smile } from "lucide-react";

export const SOCIAL_KPIS = [
  { icon: Users, label: "Workforce Diversity", value: "47", unit: "%", accent: "secondary" as const, trend: { value: "+2.1%", direction: "up" as const }, progress: 47 },
  { icon: GraduationCap, label: "Training Completion", value: "91", unit: "%", accent: "secondary" as const, trend: { value: "+5.4%", direction: "up" as const }, progress: 91 },
  { icon: Smile, label: "Employee Satisfaction", value: "8.4", unit: "/10", accent: "secondary" as const, trend: { value: "+0.3", direction: "up" as const }, progress: 84 },
];

export const DIVERSITY_HEATMAP = {
  rows: ["Executive", "Senior Mgmt", "Middle Mgmt", "Individual Contributor", "Entry Level"],
  columns: ["Women", "Men", "Non-Binary", "Underrepresented", "Veterans", "PWD"],
  cells: [
    [{ value: 32, label: "Women in Executive roles" }, { value: 62, label: "Men in Executive roles" }, { value: 2, label: "Non-Binary in Executive roles" }, { value: 18, label: "Underrepresented groups, Executive" }, { value: 6, label: "Veterans, Executive" }, { value: 4, label: "PWD, Executive" }],
    [{ value: 38, label: "Women in Senior Mgmt" }, { value: 56, label: "Men in Senior Mgmt" }, { value: 3, label: "Non-Binary in Senior Mgmt" }, { value: 22, label: "Underrepresented, Senior Mgmt" }, { value: 7, label: "Veterans, Senior Mgmt" }, { value: 5, label: "PWD, Senior Mgmt" }],
    [{ value: 45, label: "Women in Middle Mgmt" }, { value: 50, label: "Men in Middle Mgmt" }, { value: 4, label: "Non-Binary in Middle Mgmt" }, { value: 28, label: "Underrepresented, Middle Mgmt" }, { value: 8, label: "Veterans, Middle Mgmt" }, { value: 6, label: "PWD, Middle Mgmt" }],
    [{ value: 49, label: "Women, IC" }, { value: 46, label: "Men, IC" }, { value: 5, label: "Non-Binary, IC" }, { value: 34, label: "Underrepresented, IC" }, { value: 9, label: "Veterans, IC" }, { value: 7, label: "PWD, IC" }],
    [{ value: 52, label: "Women, Entry Level" }, { value: 43, label: "Men, Entry Level" }, { value: 5, label: "Non-Binary, Entry Level" }, { value: 38, label: "Underrepresented, Entry Level" }, { value: 10, label: "Veterans, Entry Level" }, { value: 8, label: "PWD, Entry Level" }],
  ],
};

export interface PendingActivity {
  id: string;
  category: string;
  timestamp: string;
  title: string;
  description: string;
}

export const PENDING_ACTIVITIES: PendingActivity[] = [
  { id: "p1", category: "Volunteering", timestamp: "2h ago", title: "Coastal Cleanup — 24 participants", description: "Submitted by Priya Nair for approval and XP allocation." },
  { id: "p2", category: "Training", timestamp: "5h ago", title: "Unconscious Bias Workshop", description: "Completed by 38 employees, requesting completion credit." },
  { id: "p3", category: "Donation Match", timestamp: "1d ago", title: "Employee Giving Campaign Q3", description: "$12,400 raised, requesting 1:1 company match approval." },
];

export const ACTIVITY_CARDS = [
  {
    id: "ac1",
    imageUrl: "https://picsum.photos/seed/social-mentor/480/300",
    title: "Mentorship Program Cohort 4",
    meta: "68% participation",
    chips: ["Active"],
    avatarUrls: ["https://i.pravatar.cc/64?img=15", "https://i.pravatar.cc/64?img=16"],
    avatarExtra: 32,
    ctaLabel: "Details",
  },
  {
    id: "ac2",
    imageUrl: "https://picsum.photos/seed/social-giving/480/300",
    title: "Q3 Employee Giving Campaign",
    meta: "$12,400 raised",
    chips: ["Ending Soon"],
    avatarUrls: ["https://i.pravatar.cc/64?img=17", "https://i.pravatar.cc/64?img=18"],
    avatarExtra: 54,
    ctaLabel: "Details",
  },
];
