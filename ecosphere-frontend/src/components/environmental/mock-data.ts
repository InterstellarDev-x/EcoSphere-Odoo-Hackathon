import { Cloud, Gauge, Bolt } from "lucide-react";

export const ENVIRONMENTAL_KPIS = [
  { icon: Cloud, label: "Total Emissions", value: "12,480", unit: "t CO₂e", accent: "primary" as const, trend: { value: "-4.2%", direction: "down" as const, positive: true } },
  { icon: Gauge, label: "Carbon Intensity", value: "0.34", unit: "t/rev $M", accent: "primary" as const, trend: { value: "-1.8%", direction: "down" as const, positive: true } },
  { icon: Bolt, label: "Energy Usage", value: "8,920", unit: "MWh", accent: "secondary" as const, trend: { value: "+2.1%", direction: "up" as const, positive: false } },
];

export const SCOPE_EMISSIONS = [
  { month: "Feb", scope1: 120, scope2: 180, scope3: 220 },
  { month: "Mar", scope1: 115, scope2: 175, scope3: 210 },
  { month: "Apr", scope1: 108, scope2: 168, scope3: 200 },
  { month: "May", scope1: 102, scope2: 160, scope3: 190 },
  { month: "Jun", scope1: 96, scope2: 152, scope3: 178 },
  { month: "Jul", scope1: 90, scope2: 145, scope3: 168 },
];

export type GoalStatus = "On Track" | "At Risk" | "Critical" | "Complete";

export interface Goal {
  id: string;
  name: string;
  department: string;
  status: GoalStatus;
  progress: number;
  deadline: string;
}

export const GOALS: Goal[] = [
  { id: "g1", name: "Reduce Scope 1 emissions by 15%", department: "Operations", status: "On Track", progress: 82, deadline: "Dec 2026" },
  { id: "g2", name: "Switch to 100% renewable energy", department: "Facilities", status: "At Risk", progress: 54, deadline: "Jun 2027" },
  { id: "g3", name: "Zero landfill waste initiative", department: "Supply Chain", status: "Critical", progress: 21, deadline: "Mar 2026" },
  { id: "g4", name: "Fleet electrification phase 1", department: "Logistics", status: "On Track", progress: 68, deadline: "Sep 2026" },
  { id: "g5", name: "Water usage reduction program", department: "Operations", status: "Complete", progress: 100, deadline: "Jan 2026" },
  { id: "g6", name: "Sustainable packaging rollout", department: "Product", status: "On Track", progress: 74, deadline: "Nov 2026" },
];

export const CALCULATOR_ACTIVITIES = [
  { value: "flight", label: "Business Flight (per hour)", factor: 90 },
  { value: "trucking", label: "Freight Trucking (per km)", factor: 0.12 },
  { value: "electricity", label: "Grid Electricity (per kWh)", factor: 0.42 },
  { value: "natural-gas", label: "Natural Gas (per therm)", factor: 5.3 },
];
