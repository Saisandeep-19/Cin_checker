
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useMemo, useState } from "react";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import SummaryBar, { type FilterType } from "./components/SummaryBar";
import ResultsTable from "./components/ResultsTable";
import EmptyState from "./components/EmptyState";
import { parseList } from "./lib/parseList";
import { exportCsv } from "./lib/exportCsv";

function App() {
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const debouncedInput = useDebouncedValue(input, 300);
  const isProcessing = input !== debouncedInput;

  const { results, error } = useMemo(() => {
    try {
      return {
        results: parseList(debouncedInput),
        error: "",
      };
    } catch (err) {
      return {
        results: [],
        error:
          err instanceof Error
            ? err.message
            : "Unable to process input.",
      };
    }
  }, [debouncedInput]);

  const filteredResults = useMemo(() => {
    if (filter === "valid") {
      return results.filter((item) => item.isValid);
    }

    if (filter === "invalid") {
      return results.filter((item) => !item.isValid);
    }

    return results;
  }, [results, filter]);

  function handleExport() {
    const csv = exportCsv(filteredResults);

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "cin-llpin-results.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-white px-4 py-3 font-medium text-blue-700 shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <Header />

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl space-y-7 px-4 py-7 sm:space-y-8 sm:px-6 sm:py-10 lg:px-8"
      >
        <section aria-labelledby="page-title">
          <h1
            id="page-title"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            CIN & LLPIN Checker
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Validate and decode Corporate Identification Numbers
            and Limited Liability Partnership Identification Numbers
            in seconds.
          </p>
        </section>

        <InputPanel
          value={input}
          onChange={setInput}
        />

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
          >
            {error}
          </div>
        )}

        {!error && results.length > 0 && (
          <>
            <SummaryBar
              results={results}
              filter={filter}
              onFilterChange={setFilter}
            />

            <section
              aria-labelledby="results-title"
              aria-busy={isProcessing}
              className="min-w-0 space-y-4"
            >
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h2
                    id="results-title"
                    className="text-lg font-semibold text-slate-900"
                  >
                    Validation results
                  </h2>

                  <p
                    className="mt-1 text-sm text-slate-500"
                    aria-live="polite"
                  >
                    Showing {filteredResults.length} of {results.length} entries
                  </p>

                  {isProcessing && (
                    <p
                      role="status"
                      className="mt-1 text-sm text-blue-600"
                    >
                      Updating results...
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleExport}
                  disabled={filteredResults.length === 0}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  Download CSV
                </button>
              </div>

              {filteredResults.length > 0 ? (
                <ResultsTable results={filteredResults} />
              ) : (
                <EmptyState
                  title="No matching results"
                  description="There are no entries matching the selected filter."
                />
              )}
            </section>
          </>
        )}

        {!error && results.length === 0 && (
          <EmptyState />
        )}

        <section
          aria-labelledby="information-title"
          className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5"
        >
          <h2
            id="information-title"
            className="text-sm font-semibold text-slate-800"
          >
            Important information
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            A valid result only means that the identifier follows
            the expected format. It does not confirm that a company
            or LLP exists or is registered with the Ministry of
            Corporate Affairs (MCA).
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            All validation happens locally in your browser.
            Your pasted identifiers are not uploaded to a server.
          </p>
        </section>

        <footer className="border-t border-slate-200 py-5 text-center text-xs leading-5 text-slate-500">
          CIN & LLPIN Checker · Format validation only
        </footer>
      </main>
    </div>
  );
}

export default App;
