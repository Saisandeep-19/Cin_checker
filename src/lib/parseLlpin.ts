
import type { Result } from "./types";

export function parseLlpin(
  value: string,
  lineNumber = 1,
  originalText = value,
  normalizationNotes: string[] = []
): Result {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check total length
  if (value.length !== 8) {
    errors.push(
      `Expected 8 characters, but found ${value.length}.`
    );
  } else {
    // Check first three characters
    if (!/^[A-Z]{3}$/.test(value.slice(0, 3))) {
      errors.push(
        "Characters 1-3: LLPIN must start with exactly 3 letters."
      );
    }

    // Check hyphen
    if (value[3] !== "-") {
      errors.push(
        'Character 4: expected a hyphen "-".'
      );
    }

    // Check last four characters
    if (!/^\d{4}$/.test(value.slice(4, 8))) {
      errors.push(
        "Characters 5-8: LLPIN must end with exactly 4 digits."
      );
    }
  }

  return {
    lineNumber,
    originalText,
    cleanedValue: value,
    kind: "LLPIN",
    isValid: errors.length === 0,
    errors,
    warnings,
    normalizationNotes,
  };
}
