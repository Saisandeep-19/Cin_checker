
import type { CinDetails } from "../lib/types";

interface CinBreakdownProps {
  details: CinDetails;
}

export default function CinBreakdown({
  details,
}: CinBreakdownProps) {
  const fields = [
    ["Listing status", details.listingStatus],
    ["Industry code", details.industryCode],
    ["State / Registrar", `${details.stateCode} — ${details.stateName}`],
    ["Registration year", String(details.year)],
    ["Company type", `${details.companyType} — ${details.companyTypeName}`],
    ["Registration number", details.registrationNumber],
  ];

  return (
    <dl
      aria-label="Decoded CIN information"
      className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
    >
      {fields.map(([label, value]) => (
        <div
          key={label}
          className="min-w-0 rounded-lg border border-slate-200 bg-white p-3"
        >
          <dt className="text-xs font-medium text-slate-500">
            {label}
          </dt>

          <dd className="mt-1 break-words text-sm font-semibold leading-6 text-slate-800">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
