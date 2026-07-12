import { MoreHorizontal, UserPlus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { TEAM_MEMBERS, type TeamMember, type Role } from "@/components/settings/mock-data";

const ROLE_VARIANT: Record<Role, "primary" | "secondary" | "neutral"> = {
  Admin: "primary",
  Editor: "secondary",
  Viewer: "neutral",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").toUpperCase();
}

function SecuritySection() {
  const columns: DataTableColumn<TeamMember>[] = [
    {
      header: "Member",
      accessor: (m) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{initials(m.name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-label-md text-on-surface">{m.name}</p>
            <p className="text-label-sm text-on-surface-variant">{m.email}</p>
          </div>
        </div>
      ),
    },
    { header: "Role", accessor: (m) => <Badge variant={ROLE_VARIANT[m.role]}>{m.role}</Badge> },
    { header: "", accessor: () => (
      <Button variant="ghost" size="icon">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    ), className: "w-12" },
  ];

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between border-b-0">
        <div>
          <CardTitle>Roles & Permissions</CardTitle>
          <CardDescription>Manage who can access and edit ESG data</CardDescription>
        </div>
        <Button size="sm" variant="secondary">
          <UserPlus className="h-4 w-4" />
          Invite
        </Button>
      </CardHeader>
      <DataTable columns={columns} data={TEAM_MEMBERS} keyExtractor={(m) => m.id} />
    </Card>
  );
}

export { SecuritySection };
