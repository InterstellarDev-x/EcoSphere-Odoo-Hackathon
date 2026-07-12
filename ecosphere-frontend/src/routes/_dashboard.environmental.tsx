import { createFileRoute } from "@tanstack/react-router";
import Environmental from "@/pages/Environmental";

export const Route = createFileRoute("/_dashboard/environmental")({
  component: Environmental,
});
