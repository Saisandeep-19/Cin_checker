
import type { Result } from "./types";

const HEADERS = [
  "Line Number",
  "Original Input",
  "Cleaned Value",
  "Type",
  "Status",
  "Listing Status",
  "Industry Code",
  "State Code",
  "State Name",
  "Year",
  "Company Type",
  "Company Type Name",
  "Registration Number",
  "Errors",
  "Warnings",
  "Normalization Notes",
];

function protectCell(value: string): string {
  // Prevent spreadsheet formula injection
  if (/^[\s]*[=+\-@]/.test(value)) {
    return `'${value}`;
  }

  return value;
}

function escapeCsv(value: unknown): string {
  let text = protectCell(String(value ?? ""));

  text = text.replace(/"/g, '""');

  return `"${text}"`;
}

export function exportCsv(results: Result[]): string {
  const rows: string[][] = [];

  rows.push(HEADERS);

  for (const result of results) {
    const decoded = result.decoded;

    rows.push([
      String(result.lineNumber),
      result.originalText,
      result.cleanedValue,
      result.kind,
      result.isValid ? "Valid" : "Invalid",
      decoded?.listingStatus ?? "",
      decoded?.industryCode ?? "",
      decoded?.stateCode ?? "",
      decoded?.stateName ?? "",
      decoded ? String(decoded.year) : "",
      decoded?.companyType ?? "",
      decoded?.companyTypeName ?? "",
      decoded?.registrationNumber ?? "",
      result.errors.join("; "),
      result.warnings.join("; "),
      result.normalizationNotes.join("; "),
    ]);
  }

  return rows
    .map((row) => row.map(escapeCsv).join(","))
    .join("\r\n");
}