
export const STATE_CODES: Record<string, string> = {
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CG: "Chhattisgarh",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
  AN: "Andaman and Nicobar Islands",
  CH: "Chandigarh",
  DH: "Dadra and Nagar Haveli",
  DD: "Daman and Diu",
  DL: "Delhi",
  LD: "Lakshadweep",
  PY: "Puducherry",
  LA: "Ladakh",
  TS: "Telangana",

  // Legacy and alternative codes
  OR: "Odisha",
  TG: "Telangana",
  UR: "Uttarakhand",
  UT: "Uttarakhand",

  // Additional ROC registrar codes
  DC: "Delhi II",
  MR: "Mumbai II",
  ME: "Nagpur",
  UW: "Uttar Pradesh II",
  WR: "Kolkata II",
  PN: "Pune",
  TZ: "Coimbatore",
};

export const COMPANY_TYPES: Record<string, string> = {
  PTC: "Private Limited Company",
  PLC: "Public Limited Company",
  OPC: "One Person Company",
  NPL: "Not-for-Profit Company",
  FTC: "Foreign Company",
  FLC: "FLC",
  GOI: "Government of India Company",
  SGC: "State Government Company",
  GAP: "Guarantee and Association",
  GAT: "Guarantee and Trust",
  ULL: "Unlimited Liability Company",
  ULT: "Unlimited Liability Trust",
};

export const NEW_REGISTRAR_CODES = [
  "DC",
  "MR",
  "ME",
  "UW",
  "WR"
] as const;

export const MAX_INPUT_LINES = 5000;
