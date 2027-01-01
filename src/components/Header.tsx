
export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-sm"
          >
            C
          </div>

          <div className="min-w-0">
            <p className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              CIN Checker
            </p>

            <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-sm">
              CIN and LLPIN Validator & Decoder
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-full bg-emerald-50 px-2.5 py-2 text-[10px] font-medium text-emerald-700 sm:px-3 sm:text-xs">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-500"
          />
          <span>Browser Based</span>
        </div>
      </div>
    </header>
  );
}
