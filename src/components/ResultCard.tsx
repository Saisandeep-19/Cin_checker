
import { useState } from "react";
import type { Result } from "../lib/types";
import CinBreakdown from "./CinBreakdown";

interface ResultCardProps {
  result: Result;
}

export default function ResultCard({ result }: ResultCardProps) {
  const [expanded, setExpanded] = useState(false);

  const detailsId = `result-details-${result.lineNumber}`;

  return (
    <article
      aria-label={`Result for line ${result.lineNumber}`}
      className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">
            Line {result.lineNumber} · {result.kind}
          </p>

          <p className="mt-2 break-all font-mono text-sm font-semibold text-slate-800">
            {result.cleanedValue}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            result.isValid
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {result.isValid ? "Valid" : "Invalid"}
        </span>
      </div>

      {result.errors.length > 0 && (
        <ul
          aria-label="Validation errors"
          className="mt-3 list-disc space-y-1 pl-5"
        >
          {result.errors.map((error, index) => (
            <li key={index} className="break-words text-sm text-red-600">
              {error}
            </li>
          ))}
        </ul>
      )}

      {result.warnings.length > 0 && (
        <ul
          aria-label="Validation warnings"
          className="mt-3 list-disc space-y-1 pl-5"
        >
          {result.warnings.map((warning, index) => (
            <li key={index} className="break-words text-sm text-amber-700">
              {warning}
            </li>
          ))}
        </ul>
      )}

      {result.normalizationNotes.length > 0 && (
        <p className="mt-3 break-words text-xs leading-5 text-slate-500">
          Normalized: {result.normalizationNotes.join(" ")}
        </p>
      )}

      {result.kind === "CIN" && result.decoded && (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="min-h-10 rounded-md text-sm font-semibold text-blue-600 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {expanded ? "Hide CIN breakdown −" : "View CIN breakdown +"}
          </button>

          {expanded && (
            <div id={detailsId} className="mt-4">
              <CinBreakdown details={result.decoded} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}
