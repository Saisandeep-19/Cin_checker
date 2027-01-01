
import { describe, it, expect } from "vitest";

import { normalise } from "../src/lib/normalise";
import { parseCin } from "../src/lib/parseCin";
import { parseLlpin } from "../src/lib/parseLlpin";
import { parseList } from "../src/lib/parseList";
import { exportCsv } from "../src/lib/exportCsv";

// --------------------------------
// CIN TESTS
// --------------------------------

describe("CIN Parser", () => {
  it("should accept a valid CIN", () => {
    const result = parseCin("L17110MH1973PLC019786");

    expect(result.isValid).toBe(true);
    expect(result.kind).toBe("CIN");
  });

  it("should decode all CIN fields correctly", () => {
    const result = parseCin("L17110MH1973PLC019786");

    expect(result.decoded?.listingStatus).toBe("L");
    expect(result.decoded?.industryCode).toBe("17110");
    expect(result.decoded?.stateCode).toBe("MH");
    expect(result.decoded?.year).toBe(1973);
    expect(result.decoded?.companyType).toBe("PLC");
    expect(result.decoded?.registrationNumber).toBe("019786");
  });

  it("should accept a valid newer registrar code", () => {
    const result = parseCin("U74102UW2026PTC256341");

    expect(result.isValid).toBe(true);
  });

  it("should reject an incorrect CIN length", () => {
    const result = parseCin("L17110MH1973PLC");

    expect(result.isValid).toBe(false);
    expect(result.errors[0]).toContain("21 characters");
  });

  it("should reject an invalid listing status", () => {
    const result = parseCin("X17110MH1973PLC019786");

    expect(result.isValid).toBe(false);
  });

  it("should reject an invalid industry code", () => {
    const result = parseCin("L1A110MH1973PLC019786");

    expect(result.isValid).toBe(false);
    expect(result.errors.join(" ")).toContain("industry code");
  });

  it("should reject an unknown state code", () => {
    const result = parseCin("L17110ZZ1973PLC019786");

    expect(result.isValid).toBe(false);
    expect(result.errors.join(" ")).toContain("ZZ");
  });

  it("should reject a future year", () => {
    const result = parseCin("L17110MH2099PLC019786");

    expect(result.isValid).toBe(false);
    expect(result.errors.join(" ")).toContain("future");
  });

  it("should reject an unknown company type", () => {
    const result = parseCin("L17110MH1973ABC019786");

    expect(result.isValid).toBe(false);
    expect(result.errors.join(" ")).toContain("company type");
  });

  it("should reject an invalid registration number", () => {
    const result = parseCin("L17110MH1973PLC01978A");

    expect(result.isValid).toBe(false);
    expect(result.errors.join(" ")).toContain("registration number");
  });

  it("should warn about a zero registration number", () => {
    const result = parseCin("L17110MH1973PLC000000");

    expect(result.isValid).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
  });
});

// --------------------------------
// LLPIN TESTS
// --------------------------------

describe("LLPIN Parser", () => {
  it("should accept a valid LLPIN", () => {
    const result = parseLlpin("ABC-1234");

    expect(result.isValid).toBe(true);
    expect(result.kind).toBe("LLPIN");
  });

  it("should reject an invalid LLPIN length", () => {
    const result = parseLlpin("AB-1234");

    expect(result.isValid).toBe(false);
    expect(result.errors[0]).toContain("8 characters");
  });

  it("should reject an invalid LLPIN letter section", () => {
    const result = parseLlpin("12C-1234");

    expect(result.isValid).toBe(false);
  });

  it("should reject an invalid LLPIN number section", () => {
    const result = parseLlpin("ABC-12A4");

    expect(result.isValid).toBe(false);
  });
});

// --------------------------------
// NORMALIZATION TESTS
// --------------------------------

describe("Input Normalization", () => {
  it("should convert lowercase to uppercase", () => {
    const result = normalise("abc-1234");

    expect(result.cleanedValue).toBe("ABC-1234");
  });

  it("should remove extra spaces", () => {
    const result = normalise(" L17110MH1973PLC019786 ");

    expect(result.cleanedValue).toBe("L17110MH1973PLC019786");
  });

  it("should remove trailing commas", () => {
    const result = normalise("ABC-1234,");

    expect(result.cleanedValue).toBe("ABC-1234");
  });

  it("should restore a missing LLPIN hyphen", () => {
    const result = normalise("ABC1234");

    expect(result.cleanedValue).toBe("ABC-1234");
  });

  it("should not replace O with zero", () => {
    const result = normalise("L1711OMH1973PLC019786");

    expect(result.cleanedValue).toContain("O");
  });

  it("should remove invisible characters", () => {
    const result = normalise("ABC\u200B-1234");

    expect(result.cleanedValue).toBe("ABC-1234");
  });
});

// --------------------------------
// MULTIPLE INPUT TESTS
// --------------------------------

describe("Multiple Input Processing", () => {
  it("should process multiple identifiers", () => {
    const input = [
      "L17110MH1973PLC019786",
      "ABC-1234",
      "U74102UW2026PTC256341",
    ].join("\n");

    const results = parseList(input);

    expect(results.length).toBe(3);
    expect(results[0].isValid).toBe(true);
    expect(results[1].isValid).toBe(true);
    expect(results[2].isValid).toBe(true);
  });

  it("should preserve original line numbers", () => {
    const results = parseList(
      "L17110MH1973PLC019786\n\nABC-1234"
    );

    expect(results[0].lineNumber).toBe(1);
    expect(results[1].lineNumber).toBe(3);
  });

  it("should identify duplicate identifiers", () => {
    const results = parseList(
      "ABC-1234\nABC-1234"
    );

    expect(results[0].warnings.length).toBeGreaterThan(0);
    expect(results[1].warnings.length).toBeGreaterThan(0);
  });

  it("should identify PAN-like input", () => {
    const results = parseList("ABCDE1234F");

    expect(results[0].isValid).toBe(false);
    expect(results[0].errors[0]).toContain("PAN");
  });

  it("should identify GSTIN-like input", () => {
    const results = parseList("27ABCDE1234F1Z5");

    expect(results[0].isValid).toBe(false);
    expect(results[0].errors[0]).toContain("GSTIN");
  });

  it("should return an empty array for blank input", () => {
    expect(parseList("   \n\n")).toEqual([]);
  });

  it("should reject input exceeding the line limit", () => {
    const input = Array(5001).fill("ABC-1234").join("\n");

    expect(() => parseList(input)).toThrow("maximum allowed");
  });
});

// --------------------------------
// CSV TESTS
// --------------------------------

describe("CSV Export", () => {
  it("should generate CSV headers", () => {
    const csv = exportCsv([]);

    expect(csv).toContain("Line Number");
    expect(csv).toContain("Original Input");
    expect(csv).toContain("Status");
  });

  it("should include validation results", () => {
    const results = parseList("ABC-1234");
    const csv = exportCsv(results);

    expect(csv).toContain("ABC-1234");
    expect(csv).toContain("Valid");
  });

  it("should neutralize spreadsheet formulas", () => {
    const results = parseList("=ABC-1234");
    const csv = exportCsv(results);

    expect(csv).toContain("'=ABC-1234");
  });
});