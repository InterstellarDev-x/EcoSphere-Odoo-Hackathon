import { createFileRoute } from "@tanstack/react-router";
import Gamification from "@/pages/Gamification";

export const Route = createFileRoute("/_dashboard/gamification")({
  component: Gamification,
});
