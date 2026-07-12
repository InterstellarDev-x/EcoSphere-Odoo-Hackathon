import { Zap, Truck, Plane, Building2 } from "lucide-react";

export const SETTINGS_SECTIONS = [
  { id: "organization", label: "Organization" },
  { id: "compliance", label: "Compliance" },
  { id: "integrations", label: "Integrations" },
  { id: "security", label: "Security" },
] as const;

export const EMISSION_FACTORS = [
  { id: "ef1", icon: Zap, label: "Grid Electricity", unit: "kg CO₂e / kWh", value: 0.42 },
  { id: "ef2", icon: Truck, label: "Road Freight", unit: "kg CO₂e / km", value: 0.12 },
  { id: "ef3", icon: Plane, label: "Air Travel (short-haul)", unit: "kg CO₂e / km", value: 0.18 },
  { id: "ef4", icon: Building2, label: "Office Natural Gas", unit: "kg CO₂e / therm", value: 5.3 },
];

export type Role = "Admin" | "Editor" | "Viewer";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { id: "u1", name: "Alex Sterling", email: "alex.sterling@ecosphere.com", role: "Admin" },
  { id: "u2", name: "Priya Nair", email: "priya.nair@ecosphere.com", role: "Editor" },
  { id: "u3", name: "Marcus Webb", email: "marcus.webb@ecosphere.com", role: "Editor" },
  { id: "u4", name: "Jenna Cho", email: "jenna.cho@ecosphere.com", role: "Viewer" },
];
