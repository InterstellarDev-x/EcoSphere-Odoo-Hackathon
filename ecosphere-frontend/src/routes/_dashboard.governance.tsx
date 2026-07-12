import { createFileRoute } from "@tanstack/react-router";
import Governance from "@/pages/Governance";

export const Route = createFileRoute("/_dashboard/governance")({
  component: Governance,
});
