
import { STATE_CODES, COMPANY_TYPES, NEW_REGISTRAR_CODES } from "./codes";
import type { Result, CinDetails } from "./types";

export function parseCin(
  value: string,
  lineNumber = 1,
  originalText = value,
  normalizationNotes: string[] = []
): Result {
  const errors: string[] = [];
  const warnings: string[] = [];

  // CIN must contain exactly 21 characters
  if (value.length !== 21) {
    errors.push(
      `Expected 21 characters, but found ${value.length}.`
    );

    return {
      lineNumber,
      originalText,
      cleanedValue: value,
      kind: "CIN",
      isValid: false,
      errors,
      warnings,
      normalizationNotes,
    };
  }

  // Extract the six CIN components
  const listingStatus = value.slice(0, 1);
  const industryCode = value.slice(1, 6);
  const stateCode = value.slice(6, 8);
  const yearText = value.slice(8, 12);
  const companyType = value.slice(12, 15);
  const registrationNumber = value.slice(15, 21);

  const year = Number(yearText);

  // 1. Listing status
  if (!/^[LU]$/.test(listingStatus)) {
    errors.push(
      `Character 1: listing status must be L or U. Found "${listingStatus}".`
    );
  }

  // 2. Industry code
  if (!/^\d{5}$/.test(industryCode)) {
    errors.push(
      `Characters 2-6: industry code must contain exactly 5 digits.`
    );
  }

  // 3. State or registrar code
  if (!STATE_CODES[stateCode]) {
    errors.push(
      `Characters 7-8: unknown state/registrar code "${stateCode}".`
    );
  }

  // 4. Registration year
  if (!/^\d{4}$/.test(yearText)) {
    errors.push(
      `Characters 9-12: year must contain exactly 4 digits.`
    );
  } else if (year > new Date().getFullYear()) {
    errors.push(
      `Characters 9-12: registration year ${year} is in the future.`
    );
  }

  // 5. Company type
  if (!COMPANY_TYPES[companyType]) {
    errors.push(
      `Characters 13-15: unknown company type "${companyType}".`
    );
  }

  // 6. Registration number
  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push(
      `Characters 16-21: registration number must contain exactly 6 digits.`
    );
  }

  // Warnings do not make a CIN invalid
  if (
    registrationNumber === "000000" &&
    /^\d{6}$/.test(registrationNumber)
  ) {
    warnings.push("Registration number is 000000. Please verify it.");
  }

  if (
    listingStatus === "L" &&
    ["PTC", "OPC"].includes(companyType)
  ) {
    warnings.push(
      "Listing status L is combined with PTC or OPC. Please verify this combination."
    );
  }

  const newerCodes: readonly string[] = NEW_REGISTRAR_CODES;

  if (
    newerCodes.includes(stateCode) &&
    /^\d{4}$/.test(yearText) &&
    year < 2026
  ) {
    warnings.push(
      "This newer registrar code is combined with an older registration year. A company may have moved, so this is not automatically invalid."
    );
  }

  // Build decoded information
  const decoded: CinDetails = {
    listingStatus,
    industryCode,
    stateCode,
    stateName: STATE_CODES[stateCode] || "Unknown",
    year,
    companyType,
    companyTypeName: COMPANY_TYPES[companyType] || "Unknown",
    registrationNumber,
  };

  return {
    lineNumber,
    originalText,
    cleanedValue: value,
    kind: "CIN",
    isValid: errors.length === 0,
    decoded,
    errors,
    warnings,
    normalizationNotes,
  };
}
