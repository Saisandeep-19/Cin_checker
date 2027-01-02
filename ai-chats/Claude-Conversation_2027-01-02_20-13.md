# Claude Conversation

| **Field** | **Value** |
|---|---|
| Platform | Claude |
| Exported | 2027-01-02 20:13:06 |
| URL | https://claude.ai/share/a19fe136-d4f0-4ac4-8eeb-858fd7163df0 |

---

**User**

> The task: build a CIN checkerEvery Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

**Claude**

I’ll start by checking the CIN and LLPIN rules against real sources, then put the plan together.

## CIN and LLPIN checker: development plan

### What the research changes

- **New registrar codes exist.** Since 16 February 2026, new CINs can carry DC, MR, ME, UW or WR ([FalconEbiz guide](https://falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html)). I found listings with [UW](https://trust.fundraksha.com/company/erica-interior-designer-private-limited-u74102uw2026ptc256341) and [WR](https://corptick.com/company/vyntrix-industrial-security-and-management-private-limited-u78200wr2026ptc295299) CINs. A checker using an old state list will wrongly reject real companies.
- **Some states have two codes:** OR/OD, TG/TS and UR/UT. Maharashtra also has PN, and Tamil Nadu has TZ.
- **An LLPIN carries no state, year, type or listing status.** Show “Not in an LLPIN” and never guess.
- **“Valid” only means well-formed.** MCA hasn’t published a formal CIN specification ([Ofin Legal](https://ofinlegal.com/tools-calculators/cin-llpin-lookup)), and I found no check digit. The page must say it doesn’t confirm that the company exists.

| Position | Part | Rule |
| --- | --- | --- |
| 1 | Listing status | L or U |
| 2–6 | Industry code | 5 digits |
| 7–8 | State/registrar | Known code |
| 9–12 | Year | 4 digits, not in the future |
| 13–15 | Company type | PTC, PLC, OPC, NPL, FTC, FLC, GOI, SGC, GAP, GAT, ULL, ULT |
| 16–21 | Registration number | 6 digits |

LLPIN: three letters, a hyphen, four digits.

### 1. Tech stack

| Choice | Why |
| --- | --- |
| Vite + React + TypeScript | Fast setup, typed results, clear component structure |
| Tailwind CSS | Quick responsive layout with consistent spacing and colour |
| Vitest | Tests the parsing rules with little configuration |
| Vercel | Free, and redeploys on each push |
| No backend or database | Decoding is pure logic, so pasted data stays in the browser |

Use VS Code or GitHub Codespaces for this rather than a notebook.

### 2. Architecture

```code
Textarea → splitLines → normalise → detectType ─┬→ parseCIN   ─┐
                                                └→ parseLLPIN ─┤
                                                               ↓
                              Result[] → summary, filters, table/cards, CSV
                                  ↑
                        codes.ts (states, types)
```

- **Core (lib/)** is plain TypeScript with no React. Each line returns its number, original text, cleaned value, kind, decoded fields, errors and warnings.
- **Data (codes.ts)** holds every code in one place.
- **UI (components/)** only displays results.
- **State** is just the input text and active filter. Results are derived from them.

### 3. Folder structure

```code
cin-checker/
├── src/
│   ├── lib/
│   │   ├── codes.ts
│   │   ├── normalise.ts
│   │   ├── parseCin.ts
│   │   ├── parseLlpin.ts
│   │   ├── parseList.ts
│   │   ├── exportCsv.ts
│   │   └── types.ts
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── InputPanel.tsx
│   │   ├── SummaryBar.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── ResultCard.tsx
│   │   ├── CinBreakdown.tsx
│   │   └── EmptyState.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tests/parser.test.ts
├── public/favicon.svg
├── index.html
├── README.md
├── AI_LOG.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### 4. Essential features

- Paste box with live results, **Try an example** and **Clear**
- All six requested fields, with line numbers matching the input
- Specific errors, such as “Characters 9–12: year has the letter O, expected digits”
- Summary counts and All / Valid / Invalid filters
- Tap a result to see the CIN split into its labelled parts
- CSV download for CAs working with lists
- Table on laptops, stacked cards on phones
- A short note on what “valid” means and that nothing is uploaded

### 5 and 8. Stages and time

These assume you build it with an AI coding assistant.

| Stage | Work | Minutes |
| --- | --- | --- |
| 1 | Set up project and repo, deploy a blank page | 25 |
| 2 | Code tables and parsers | 50 |
| 3 | Unit tests | 30 |
| 4 | Main UI | 80 |
| 5 | Empty, error and long-input states | 35 |
| 6 | Phone layout, accessibility, visual polish | 30 |
| 7 | README and AI log | 20 |
| 8 | Test the live site on laptop and phone | 15 |
|   | Buffer | 15 |
|   | **Total** | **300 (5 hours)** |

### 6. Validation, edge cases and challenges

**Accept and fix, telling the user:** lowercase, extra spaces, trailing commas, quotes, invisible characters from Excel, and an LLPIN without its hyphen.

**Reject with a reason:**

- Wrong length, saying how many characters were found
- Wrong character type, unknown state or type, or a future year
- GSTIN, PAN or foreign company number (FCRN), naming what it looks like
- Don’t silently change O to 0 or I to 1; only suggest it

**Warn without rejecting:**

- Duplicate lines
- Registration number 000000
- L combined with PTC or OPC
- A newer state code with an old year, since a company that moved may carry one

**Input states:**

- Empty or blank lines only: show the example, not an error
- Very long: debounce typing, show results in batches and set a stated limit such as 5,000 lines, never cutting off silently
- One huge line: wrap or truncate it without breaking the layout
- CSV: neutralise cells beginning with `=`, `+`, `-` or `@`

**Main challenge:** sources disagree on FLC (financial lease company vs. public subsidiary of a foreign company). Check it against real records before choosing a label.

**Test with:** `L17110MH1973PLC019786`, `L85110KA1981PLC013115`, `U74102UW2026PTC256341`, `U70200WR2026PTC297325`, plus one failing case for each rule.

### 7. GitHub and deployment

1. Create a public repo named `cin-checker`.
2. Import it into Vercel in stage 1, so deployment problems show up early.
3. Commit after each working step with clear messages.
4. Before submitting, open the live link in a private window and on your phone.

The README should cover the live link, a screenshot, CIN rules with sources, architecture, how to run it and known limits.

### 9. Maximising your score

| Criterion | What to do |
| --- | --- |
| AI steering (35) | Keep an honest `AI_LOG.md`: key prompts, what the AI got wrong, how you caught it. Give it one module at a time with rules and test cases. |
| Architecture (20) | Keep parsing separate from the UI, with typed results and tests |
| Functionality (20) | Handle the new and legacy codes and give exact errors |
| Presentation (15) | Clear README, and be able to explain each decision |
| Design (10) | One accent colour, one typeface, generous spacing, status shown by icon and text as well as colour |

### 11. Questions before coding

1. How is **AI steering** judged: chat transcripts, commit history, a write-up or something else? It’s worth the most points, so this matters.
2. Are you comfortable with React and TypeScript? If not, I’d switch to plain HTML, CSS and JavaScript modules with the same structure.
3. Should I write the code with you step by step, or will you use another coding tool?
4. Has the 5-hour clock already started, and is there anything required at submission besides the live link and repo?

---

**User**

> Create a Claude Doc from your last answer.

**Claude**

I’ll turn the development plan into a Claude Doc now.

Your plan is now a doc: [CIN and LLPIN checker: development plan](https://claude.ai/artifact/FoRBkuZrpdGHVMgrCa9FBF). You can edit it there, share it or download it as Word or PDF.
