import * as React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { OrganizationSection } from "@/components/settings/OrganizationSection";
import { ComplianceSection } from "@/components/settings/ComplianceSection";
import { IntegrationsSection } from "@/components/settings/IntegrationsSection";
import { SecuritySection } from "@/components/settings/SecuritySection";
import { SETTINGS_SECTIONS } from "@/components/settings/mock-data";

export default function Settings() {
  const [section, setSection] = React.useState<(typeof SETTINGS_SECTIONS)[number]["id"]>("organization");

  return (
    <Tabs value={section} onValueChange={(v) => setSection(v as typeof section)} className="flex-row gap-6">
      <TabsList className="h-fit w-56 shrink-0 flex-col items-stretch gap-0.5 bg-transparent p-0">
        {SETTINGS_SECTIONS.map((s) => (
          <TabsTrigger
            key={s.id}
            value={s.id}
            className="justify-start data-[state=active]:bg-surface-container-high data-[state=active]:shadow-none"
          >
            {s.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="min-w-0 flex-1">
        <TabsContent value="organization">
          <OrganizationSection />
        </TabsContent>
        <TabsContent value="compliance">
          <ComplianceSection />
        </TabsContent>
        <TabsContent value="integrations">
          <IntegrationsSection />
        </TabsContent>
        <TabsContent value="security">
          <SecuritySection />
        </TabsContent>
      </div>
    </Tabs>
  );
}
