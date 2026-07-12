import { createFileRoute } from "@tanstack/react-router";
import Social from "@/pages/Social";

export const Route = createFileRoute("/_dashboard/social")({
  component: Social,
});
