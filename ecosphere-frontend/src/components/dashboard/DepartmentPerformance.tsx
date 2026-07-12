import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DEPARTMENT_PERFORMANCE } from "@/components/dashboard/mock-data";

function scoreColor(score: number) {
  if (score >= 85) return "bg-primary";
  if (score >= 70) return "bg-secondary";
  return "bg-gamification";
}

function DepartmentPerformance() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Department ESG Performance</CardTitle>
      </CardHeader>
      <div className="space-y-4 p-4 pt-0">
        {DEPARTMENT_PERFORMANCE.map((dept) => (
          <div key={dept.department}>
            <div className="mb-1.5 flex items-center justify-between text-label-md">
              <span className="text-on-surface">{dept.department}</span>
              <span className="font-variant-numeric-tabular text-on-surface-variant">{dept.score}</span>
            </div>
            <Progress value={dept.score} colorClassName={scoreColor(dept.score)} />
          </div>
        ))}
      </div>
    </Card>
  );
}

export { DepartmentPerformance };
