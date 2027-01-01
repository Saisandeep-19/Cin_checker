
import { normalise } from "./normalise";
import { parseCin } from "./parseCin";
import { parseLlpin } from "./parseLlpin";
import type { Result } from "./types";

export const MAX_INPUT_LINES = 5000;

function detectType(value: string): "CIN" | "LLPIN" | "UNKNOWN" {
  // GSTIN pattern
  const gstinPattern =
    /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

  // PAN pattern
  const panPattern = /^[A-Z]{5}\d{4}[A-Z]$/;

  if (gstinPattern.test(value) || panPattern.test(value)) {
    return "UNKNOWN";
  }

  // FCRN: only identify an explicitly labelled value.
  // The project document does not provide its complete format.
  if (/^FCRN[:\s-]/.test(value)) {
    return "UNKNOWN";
  }

  // CIN: 21 characters or starts with a listing status.
  if (value.length === 21 || /^[LU]/.test(value)) {
    return "CIN";
  }

  // LLPIN-like input, including malformed lengths.
  if (
  /^[A-Z]{1,3}-/.test(value) ||
  /^[A-Z]{3}[A-Z0-9]{4,5}$/.test(value)
    ) {
  return "LLPIN";
}

  return "UNKNOWN";
}

function createUnknownResult(
  lineNumber: number,
  originalText: string,
  cleanedValue: string,
  normalizationNotes: string[]
): Result {
  let message = "Unrecognized identifier. Expected a CIN or LLPIN.";

  if (/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(cleanedValue)) {
    message = "This looks like a GSTIN, not a CIN or LLPIN.";
  } else if (/^[A-Z]{5}\d{4}[A-Z]$/.test(cleanedValue)) {
    message = "This looks like a PAN, not a CIN or LLPIN.";
  } else if (/^FCRN[:\s-]/.test(cleanedValue)) {
    message = "This appears to be labelled as an FCRN, not a CIN or LLPIN.";
  }

  return {
    lineNumber,
    originalText,
    cleanedValue,
    kind: "UNKNOWN",
    isValid: false,
    errors: [message],
    warnings: [],
    normalizationNotes,
  };
}

export function parseList(input: string): Result[] {
  if (!input.trim()) {
    return [];
  }

  const lines = input.split(/\r?\n/);

  if (lines.length > MAX_INPUT_LINES) {
    throw new Error(
      `Input contains ${lines.length} lines. The maximum allowed is ${MAX_INPUT_LINES}. No lines were processed.`
    );
  }

  const results: Result[] = [];

  for (let i = 0; i < lines.length; i++) {
    const originalText = lines[i];

    const normalized = normalise(originalText);
    const cleanedValue = normalized.cleanedValue;

    // Ignore empty lines
    if (!cleanedValue) {
      continue;
    }

    const kind = detectType(cleanedValue);

    let result: Result;

    if (kind === "CIN") {
      result = parseCin(
        cleanedValue,
        i + 1,
        originalText,
        normalized.notes
      );
    } else if (kind === "LLPIN") {
      result = parseLlpin(
        cleanedValue,
        i + 1,
        originalText,
        normalized.notes
      );
    } else {
      result = createUnknownResult(
        i + 1,
        originalText,
        cleanedValue,
        normalized.notes
      );
    }

    results.push(result);
  }

  // Detect duplicates using normalized values
  const counts = new Map<string, number>();

  for (const result of results) {
    counts.set(
      result.cleanedValue,
      (counts.get(result.cleanedValue) || 0) + 1
    );
  }

  for (const result of results) {
    if (counts.get(result.cleanedValue)! > 1) {
      result.warnings.push("Duplicate identifier found in the input.");
    }
  }

  return results;
}