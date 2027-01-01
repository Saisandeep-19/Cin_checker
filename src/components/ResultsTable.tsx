
import { Fragment, useState } from "react";
import { useBatchedItems } from "../hooks/useBatchedItems";
import type { Result } from "../lib/types";
import ResultCard from "./ResultCard";
import CinBreakdown from "./CinBreakdown";

interface ResultsTableProps {
  results: Result[];
}

export default function ResultsTable({
  results,
}: ResultsTableProps) {
  const [expandedLine, setExpandedLine] = useState<number | null>(null);

  const {
    visibleItems,
    visibleCount,
    totalCount,
    hasMore,
    showMore,
  } = useBatchedItems(results, 100);

  return (
    <section aria-label="Validation result list" className="min-w-0">
      {/* Mobile layout */}
      <div className="min-w-0 space-y-3 md:hidden">
        {visibleItems.map((result) => (
          <ResultCard
            key={result.lineNumber}
            result={result}
          />
        ))}
      </div>

      {/* Desktop layout */}
      <div className="hidden min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="table-container">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              CIN and LLPIN validation results
            </caption>

            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-4">
                  Line
                </th>
                <th scope="col" className="px-5 py-4">
                  Identifier
                </th>
                <th scope="col" className="px-5 py-4">
                  Type
                </th>
                <th scope="col" className="px-5 py-4">
                  Status
                </th>
                <th scope="col" className="px-5 py-4">
                  Details
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {visibleItems.map((result) => {
                const isExpanded = expandedLine === result.lineNumber;
                const detailsId = `table-details-${result.lineNumber}`;

                return (
                  <Fragment key={result.lineNumber}>
                    <tr className="hover:bg-slate-50">
                      <td className="px-5 py-4 text-slate-500">
                        {result.lineNumber}
                      </td>

                      <td className="max-w-xs min-w-0 break-all px-5 py-4 font-mono text-xs font-medium text-slate-800">
                        {result.cleanedValue}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {result.kind}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                            result.isValid
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {result.isValid ? "Valid" : "Invalid"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedLine(
                              isExpanded ? null : result.lineNumber
                            )
                          }
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          aria-label={`${
                            isExpanded ? "Hide" : "View"
                          } details for line ${result.lineNumber}`}
                          className="min-h-10 rounded-md px-2 font-medium text-blue-600 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                          {isExpanded ? "Hide" : "View"}
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr>
                        <td
                          id={detailsId}
                          colSpan={5}
                          className="bg-slate-50 px-5 py-5"
                        >
                          {result.decoded && (
                            <CinBreakdown details={result.decoded} />
                          )}

                          {result.errors.length > 0 && (
                            <ul className="mt-3 list-disc space-y-1 pl-5">
                              {result.errors.map((error, index) => (
                                <li
                                  key={index}
                                  className="break-words text-sm text-red-600"
                                >
                                  {error}
                                </li>
                              ))}
                            </ul>
                          )}

                          {result.warnings.length > 0 && (
                            <ul className="mt-3 list-disc space-y-1 pl-5">
                              {result.warnings.map((warning, index) => (
                                <li
                                  key={index}
                                  className="break-words text-sm text-amber-700"
                                >
                                  {warning}
                                </li>
                              ))}
                            </ul>
                          )}

                          {result.normalizationNotes.length > 0 && (
                            <p className="mt-3 break-words text-xs leading-5 text-slate-500">
                              {result.normalizationNotes.join(" ")}
                            </p>
                          )}

                          {result.kind === "LLPIN" && (
                            <p className="mt-3 text-sm text-slate-600">
                              LLPIN format: 3 letters, hyphen, 4 digits.
                            </p>
                          )}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Load more results */}
      {hasMore && (
        <div className="flex flex-col items-center gap-3 py-6">
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-slate-500"
          >
            Showing {visibleCount} of {totalCount} results
          </p>

          <button
            type="button"
            onClick={showMore}
            className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto"
          >
            Load 100 more
          </button>
        </div>
      )}

      {!hasMore && totalCount > 100 && (
        <p
          role="status"
          className="py-6 text-center text-sm text-slate-500"
        >
          All {totalCount} results displayed.
        </p>
      )}
    </section>
  );
}
