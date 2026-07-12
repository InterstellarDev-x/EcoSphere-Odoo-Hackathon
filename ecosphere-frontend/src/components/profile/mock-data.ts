import { Leaf, Gavel, Users, Trophy } from "lucide-react";
import type { TimelineEvent } from "@/components/shared/timeline";
import type { GalleryBadge } from "@/components/shared/badge-gallery";

export const PROFILE = {
  name: "Alex Sterling",
  role: "Sustainability Champion",
  level: 14,
  bio: "Leading enterprise-wide ESG data initiatives and cross-functional sustainability programs.",
  location: "Austin, TX",
  joined: "Joined March 2022",
  xp: 14250,
  xpToNext: 17000,
  avatarUrl: "https://i.pravatar.cc/160?img=12",
};

export const ACHIEVEMENTS = [
  {
    id: "ach1",
    icon: Leaf,
    module: "primary" as const,
    title: "Reduced team's carbon footprint by 18%",
    xp: 500,
    description: "Led a cross-departmental initiative to cut travel emissions.",
    date: "Jun 2026",
  },
  {
    id: "ach2",
    icon: Gavel,
    module: "tertiary" as const,
    title: "Completed governance certification",
    xp: 300,
    description: "Finished the enterprise risk & compliance training track.",
    date: "May 2026",
  },
  {
    id: "ach3",
    icon: Users,
    module: "secondary" as const,
    title: "Mentored 5 new sustainability leads",
    xp: 250,
    description: "Onboarded and coached new hires across 3 departments.",
    date: "Apr 2026",
  },
];

export const PROFILE_TIMELINE: TimelineEvent[] = [
  { id: "pt1", icon: Trophy, title: "Reached Level 14", description: "Unlocked the Sustainability Champion title.", timestamp: "2 days ago", accent: "gamification" },
  { id: "pt2", icon: Leaf, title: "Submitted Q3 emissions data", description: "Operations scope 1 & 2 reporting.", timestamp: "1 week ago", accent: "primary" },
  { id: "pt3", icon: Users, title: "Logged 20 volunteer hours", description: "Coastal cleanup + mentorship program.", timestamp: "2 weeks ago", accent: "secondary" },
];

export const PROFILE_BADGES: GalleryBadge[] = [
  { id: "pb1", icon: Leaf, name: "Carbon Champion" },
  { id: "pb2", icon: Gavel, name: "Policy Expert" },
  { id: "pb3", icon: Users, name: "Community Builder" },
  { id: "pb4", icon: Trophy, name: "Top Performer" },
];

export const PARTICIPATION_6MO = [
  { period: "Feb", activities: 4 },
  { period: "Mar", activities: 6 },
  { period: "Apr", activities: 5 },
  { period: "May", activities: 8 },
  { period: "Jun", activities: 7 },
  { period: "Jul", activities: 10 },
];

export const PARTICIPATION_1YR = [
  { period: "Q3 '25", activities: 14 },
  { period: "Q4 '25", activities: 18 },
  { period: "Q1 '26", activities: 21 },
  { period: "Q2 '26", activities: 26 },
];
