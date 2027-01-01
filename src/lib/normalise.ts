
export interface NormaliseResult {
  cleanedValue: string;
  notes: string[];
}

export function normalise(input: string): NormaliseResult {
  let value = input;
  const notes: string[] = [];

  // Remove invisible characters copied from Excel
  const withoutInvisible = value.replace(
    /[\u200B-\u200D\u2060\uFEFF]/g,
    ""
  );

  if (withoutInvisible !== value) {
    notes.push("Invisible characters removed.");
  }

  value = withoutInvisible;

  // Remove surrounding whitespace
  const trimmed = value.trim();

  if (trimmed !== value) {
    notes.push("Extra spaces removed.");
  }

  value = trimmed;

  // Remove surrounding quotes
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
    notes.push("Surrounding quotes removed.");
  }

  // Remove trailing commas
  const withoutCommas = value.replace(/,+$/, "").trim();

  if (withoutCommas !== value) {
    notes.push("Trailing commas removed.");
  }

  value = withoutCommas;

  // Remove internal whitespace and normalize case
  const withoutSpaces = value.replace(/[\s\u00A0]+/g, "");

  if (withoutSpaces !== value) {
    notes.push("Extra spaces removed.");
  }

  value = withoutSpaces.toUpperCase();

  if (value !== withoutSpaces) {
    notes.push("Lowercase characters converted to uppercase.");
  }

  // Restore a missing LLPIN hyphen
  if (/^[A-Z]{3}\d{4}$/.test(value)) {
    value = `${value.slice(0, 3)}-${value.slice(3)}`;
    notes.push("Missing LLPIN hyphen added.");
  }

  return {
    cleanedValue: value,
    notes,
  };
}
