import {
  Trophy,
  Recycle,
  HeartHandshake,
  Award,
  Gift,
  Bike,
  Droplets,
  Sun,
  Leaf,
  Users,
} from "lucide-react";
import type { TimelineEvent } from "@/components/shared/timeline";
import type { LeaderboardEntry } from "@/components/shared/leaderboard";
import type { GalleryBadge } from "@/components/shared/badge-gallery";

export const PLAYER = {
  name: "Alex Sterling",
  level: 14,
  role: "Sustainability Champion",
  xp: 14250,
  xpToNext: 17000,
};

export const CHALLENGES = [
  {
    id: "c1",
    imageUrl: "https://picsum.photos/seed/eco-bike/480/300",
    title: "Bike to Work Week",
    meta: "Ends in 4 days",
    chips: ["Environmental", "4 days left"],
    avatarUrls: ["https://i.pravatar.cc/64?img=1", "https://i.pravatar.cc/64?img=2", "https://i.pravatar.cc/64?img=3"],
    avatarExtra: 21,
    ctaLabel: "Join Challenge",
  },
  {
    id: "c2",
    imageUrl: "https://picsum.photos/seed/eco-recycle/480/300",
    title: "Zero Waste Office Sprint",
    meta: "Ends in 9 days",
    chips: ["Environmental", "9 days left"],
    avatarUrls: ["https://i.pravatar.cc/64?img=4", "https://i.pravatar.cc/64?img=5"],
    avatarExtra: 12,
    ctaLabel: "Join Challenge",
  },
  {
    id: "c3",
    imageUrl: "https://picsum.photos/seed/eco-volunteer/480/300",
    title: "Community Cleanup Drive",
    meta: "Ends in 21 days",
    chips: ["Social", "3 weeks left"],
    avatarUrls: ["https://i.pravatar.cc/64?img=6", "https://i.pravatar.cc/64?img=7", "https://i.pravatar.cc/64?img=8"],
    avatarExtra: 8,
    ctaLabel: "Join Challenge",
  },
];

export const ACHIEVEMENT_TIMELINE: TimelineEvent[] = [
  { id: "ac1", icon: Trophy, title: "Reached Level 14", description: "Unlocked the Sustainability Champion title.", timestamp: "2 days ago", accent: "gamification" },
  { id: "ac2", icon: Recycle, title: "Completed Zero Waste Sprint", description: "Diverted 340kg of waste from landfill.", timestamp: "1 week ago", accent: "primary" },
  { id: "ac3", icon: HeartHandshake, title: "Logged 20 volunteer hours", description: "Coastal cleanup + mentorship program.", timestamp: "2 weeks ago", accent: "secondary" },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { id: "l1", rank: 1, name: "Priya Nair", role: "Operations Lead", points: 18420, avatarUrl: "https://i.pravatar.cc/64?img=9" },
  { id: "l2", rank: 2, name: "Marcus Webb", role: "Supply Chain Analyst", points: 16890, avatarUrl: "https://i.pravatar.cc/64?img=10" },
  { id: "l3", rank: 3, name: "Alex Sterling", role: "Sustainability Champion", points: 14250, avatarUrl: "https://i.pravatar.cc/64?img=12", isCurrentUser: true },
  { id: "l4", rank: 4, name: "Jenna Cho", role: "HR Business Partner", points: 13100, avatarUrl: "https://i.pravatar.cc/64?img=11" },
  { id: "l5", rank: 5, name: "David Ibarra", role: "Finance Manager", points: 11720, avatarUrl: "https://i.pravatar.cc/64?img=13" },
];

export const BADGES: GalleryBadge[] = [
  { id: "b1", icon: Leaf, name: "Carbon Champion" },
  { id: "b2", icon: Recycle, name: "Zero Waste Hero" },
  { id: "b3", icon: HeartHandshake, name: "Community Builder" },
  { id: "b4", icon: Droplets, name: "Water Guardian" },
  { id: "b5", icon: Sun, name: "Solar Advocate" },
  { id: "b6", icon: Bike, name: "Green Commuter" },
  { id: "b7", icon: Users, name: "Team Mentor", locked: true },
  { id: "b8", icon: Award, name: "Decade of Service", locked: true },
  { id: "b9", icon: Trophy, name: "Top 1% Contributor", locked: true },
];

export const REWARDS = [
  { icon: Gift, title: "Extra PTO Day", description: "Redeem 5,000 XP for a day off." },
  { icon: Award, title: "Executive Recognition", description: "Featured in the quarterly all-hands." },
];
