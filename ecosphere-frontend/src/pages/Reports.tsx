import { ReportBuilder } from "@/components/reports/ReportBuilder";
import { ReportPreview } from "@/components/reports/ReportPreview";

export default function Reports() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <ReportBuilder />
      </div>
      <div className="lg:col-span-2">
        <ReportPreview />
      </div>
    </div>
  );
}
