import type { Response } from "express";
import { toCsv, toExcelBuffer, toPdfBuffer } from "./export.util.ts";
import type { ReportResult } from "./report.types.internal.ts";

export async function sendReport(res: Response, report: ReportResult, format: string | undefined) {
  const filenameBase = report.title.toLowerCase().replace(/\s+/g, "-");

  if (format === "csv") {
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="${filenameBase}.csv"`);
    res.send(toCsv(report));
    return;
  }

  if (format === "excel") {
    const buffer = await toExcelBuffer(report);
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", `attachment; filename="${filenameBase}.xlsx"`);
    res.send(buffer);
    return;
  }

  if (format === "pdf") {
    const buffer = await toPdfBuffer(report);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${filenameBase}.pdf"`);
    res.send(buffer);
    return;
  }

  res.json({ success: true, data: report });
}
