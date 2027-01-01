
interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
}

const EXAMPLE = [
  "L17110MH1973PLC019786",
  "L85110KA1981PLC013115",
  "U74102UW2026PTC256341",
  "U70200WR2026PTC297325",
  "ABC-1234",
  "INVALID123",
].join("\n");

export default function InputPanel({
  value,
  onChange,
}: InputPanelProps) {
  const count = value
    .split(/\r?\n/)
    .filter((line) => line.trim()).length;

  return (
    <section
      aria-labelledby="input-title"
      className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2
            id="input-title"
            className="text-lg font-semibold text-slate-900"
          >
            Enter identifiers
          </h2>

          <p
            id="input-help"
            className="mt-1 text-sm leading-6 text-slate-500"
          >
            Paste multiple CINs or LLPINs, one per line.
          </p>
        </div>

        <span
          role="status"
          aria-live="polite"
          className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
        >
          {count} {count === 1 ? "entry" : "entries"}
        </span>
      </div>

      <label
        htmlFor="identifier-input"
        className="mt-5 block text-sm font-medium text-slate-700"
      >
        CIN / LLPIN input
      </label>

      <textarea
        id="identifier-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={"Example:\nL17110MH1973PLC019786\nABC-1234"}
        rows={8}
        spellCheck={false}
        autoCapitalize="characters"
        aria-describedby="input-help input-limit"
        className="mt-2 min-h-48 w-full resize-y rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-base leading-7 text-slate-800 transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 sm:p-4"
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onChange(EXAMPLE)}
            className="min-h-11 flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-none"
          >
            Try an example
          </button>

          <button
            type="button"
            onClick={() => onChange("")}
            disabled={!value}
            className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            Clear
          </button>
        </div>

        <p
          id="input-limit"
          className="text-xs leading-5 text-slate-500 sm:ml-auto"
        >
          Maximum 5,000 lines
        </p>
      </div>
    </section>
  );
}
