import ExcelJS from "exceljs";
import PDFDocument from "pdfkit";
import type { ReportResult } from "./report.types.internal.ts";

function csvEscape(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export function toCsv(report: ReportResult): string {
  const header = report.columns.map((c) => csvEscape(c.label)).join(",");
  const lines = report.rows.map((row) => report.columns.map((c) => csvEscape(row[c.key])).join(","));
  return [header, ...lines].join("\n");
}

export async function toExcelBuffer(report: ReportResult): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(report.title.slice(0, 31));

  sheet.addRow([report.title]);
  sheet.addRow([`Generated at: ${report.generatedAt.toISOString()}`]);
  sheet.addRow([]);

  const summaryEntries = Object.entries(report.summary);
  if (summaryEntries.length > 0) {
    sheet.addRow(["Summary"]);
    for (const [key, value] of summaryEntries) sheet.addRow([key, value]);
    sheet.addRow([]);
  }

  sheet.addRow(report.columns.map((c) => c.label)).font = { bold: true };
  for (const row of report.rows) {
    sheet.addRow(report.columns.map((c) => row[c.key] ?? ""));
  }
  sheet.columns.forEach((col) => {
    col.width = 20;
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

export async function toPdfBuffer(report: ReportResult): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 40, size: "A4", layout: "landscape" });
    const chunks: Buffer[] = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fontSize(18).text(report.title, { align: "left" });
    doc.fontSize(9).fillColor("#555").text(`Generated at ${report.generatedAt.toISOString()}`);
    doc.moveDown();

    const summaryEntries = Object.entries(report.summary);
    if (summaryEntries.length > 0) {
      doc.fontSize(12).fillColor("#000").text("Summary", { underline: true });
      doc.fontSize(10);
      for (const [key, value] of summaryEntries) doc.text(`${key}: ${value}`);
      doc.moveDown();
    }

    const columnWidth = Math.max(60, (doc.page.width - 80) / Math.max(1, report.columns.length));
    const startX = doc.page.margins.left;
    let y = doc.y;

    doc.fontSize(10).fillColor("#000");
    report.columns.forEach((col, i) => {
      doc.text(col.label, startX + i * columnWidth, y, { width: columnWidth, ellipsis: true });
    });
    y += 16;
    doc
      .moveTo(startX, y)
      .lineTo(startX + columnWidth * report.columns.length, y)
      .stroke();
    y += 4;

    for (const row of report.rows) {
      if (y > doc.page.height - doc.page.margins.bottom - 20) {
        doc.addPage({ margin: 40, size: "A4", layout: "landscape" });
        y = doc.page.margins.top;
      }
      report.columns.forEach((col, i) => {
        const value = row[col.key];
        doc.text(value === null || value === undefined ? "" : String(value), startX + i * columnWidth, y, {
          width: columnWidth,
          ellipsis: true,
        });
      });
      y += 16;
    }

    doc.end();
  });
}
