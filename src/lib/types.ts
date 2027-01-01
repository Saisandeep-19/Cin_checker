
export type InputKind = "CIN" | "LLPIN" | "UNKNOWN";

export interface CinDetails {
  listingStatus: string;
  industryCode: string;
  stateCode: string;
  stateName: string;
  year: number;
  companyType: string;
  companyTypeName: string;
  registrationNumber: string;
}

export interface Result {
  lineNumber: number;
  originalText: string;
  cleanedValue: string;
  kind: InputKind;
  isValid: boolean;
  decoded?: CinDetails;
  errors: string[];
  warnings: string[];
  normalizationNotes: string[];
}
